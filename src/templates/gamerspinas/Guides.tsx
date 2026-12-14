import { RichBody } from "./RichBody";
import { ArticleByline, ArticleLayout, type TrendingStory } from "./ArticleLayout";
import { SampleNote } from "./SampleNote";
import { Link, getRouteApi } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, BookOpen, CalendarDays, ChevronLeft, ChevronRight, Clock3, Crown, Gamepad2, Lightbulb, Map, Monitor, Search, Settings2 } from "lucide-react";
import { discoverGuides, featuredGuide, findSeries, guideCategories, guideCategoryText, guideSeries, guideSorts, guides, guidesInSeries, popularGuides, SAMPLE_GUIDE_NOTE, type Guide, type GuideCategory, type GuideSeries } from "@/core/guides";
import { paginationItems } from "@/core/news-discovery";
import hero from "@/assets/guide-hero.webp.asset.json";
import heroVideo from "@/assets/guides-hero-1080.mp4.asset.json";
import "./reviews.css";
import "./features.css";
import "./esports.css";
import "./guides.css";

const route = getRouteApi("/guides/");
const fmt = (iso: string) => new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }).format(Date.parse(iso));
const icons: Record<GuideCategory, typeof Gamepad2> = { "Game Guides": Gamepad2, Walkthroughs: Map, Builds: Settings2, "Tips & Tricks": Lightbulb, "Hardware Guides": Monitor };
function Meta({ g }: { g: Guide }) { return <p className="gp-feature-meta"><CalendarDays size={13} />{fmt(g.publishedAt)}<span aria-hidden="true">|</span><Clock3 size={13} />{g.readTime} min read</p>; }

export function GuideCard({ g, lead = false }: { g: Guide; lead?: boolean }) {
  return <Link to="/guides/$slug" params={{ slug: g.slug }} className={lead ? "gp-feature-card gp-feature-lead" : "gp-feature-card"}>
    <div className="gp-feature-img"><img src={g.featuredImage} alt="" width={lead ? 1280 : 800} height={lead ? 720 : 450} loading={lead ? undefined : "lazy"} /></div>
    <div className="gp-feature-copy"><span className="gp-badge">{lead && g.featured ? "Featured Guide" : g.category}</span>{lead ? <h2>{g.title}</h2> : <h3>{g.title}</h3>}{lead && <p>{g.excerpt}</p>}<Meta g={g} /></div>
  </Link>;
}
function SeriesCard({ s }: { s: GuideSeries }) {
  return <Link to="/guides/series/$slug" params={{ slug: s.slug }} className="gp-tourney-card gp-series-card">
    <div className="gp-tourney-art"><img src={s.image} alt="" width={800} height={450} loading="lazy" />
      <span className="gp-series-name"><b>{s.name.toUpperCase()}</b><span className="gp-badge">Guide Series</span></span>
      <span className="gp-round-arrow"><ArrowRight size={16} /></span></div>
  </Link>;
}
function Title({ children }: { children: ReactNode }) { return <h2 className="gp-display gp-es-title"><Crown aria-hidden="true" />{children}</h2>; }

export function GuidesPage() {
  const search = route.useSearch(), navigate = route.useNavigate();
  const [q, setQ] = useState(search.q ?? "");
  const category = search.category ?? "";
  const filtered = !!(category || search.q || (search.sort && search.sort !== "latest"));
  const lead = featuredGuide();
  const pool = filtered ? guides : guides.filter((g) => g.id !== lead?.id);
  const result = discoverGuides(pool, { category, sort: search.sort, q: search.q, page: search.page, perPage: filtered ? 5 : 4 });
  const showLead = !filtered && result.page === 1 && lead;
  const [first, ...rest] = result.items;
  const leadItem = showLead ? lead : filtered ? first : undefined;
  const smalls = showLead || !filtered ? result.items : rest;
  const go = (patch: Record<string, unknown>) => navigate({ to: ".", search: (prev) => ({ ...prev, page: undefined, ...patch }), resetScroll: false });
  const goPage = (page: number) => { navigate({ to: ".", search: (prev) => ({ ...prev, page }), resetScroll: false }); document.getElementById("guides-grid")?.scrollIntoView({ behavior: "smooth" }); };

  const videoRef = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { v.pause(); return; }
    void v.play().catch(() => { /* Autoplay blocked: the poster image stays on screen. */ });
  }, []);

  return <div className="gp-page gp-reviews-page gp-features-page gp-esports-page gp-guides-page">
    <section className="gp-features-hero gp-es-hero">
      <video ref={videoRef} className="gp-guides-hero-video" poster={hero.url} autoPlay muted loop playsInline preload="metadata" aria-label="Animated gaming guidebook with a floating controller beside a gamer wearing goggles and headphones">
        <source src={heroVideo.url} type="video/mp4" />
      </video>
      <div className="gp-checkers gp-features-checkers" aria-hidden="true" />
      <div className="gp-wrap gp-features-hero-copy">
        <h1 className="gp-display"><span className="gp-highlight">GUIDES</span><Crown className="gp-features-crown" aria-hidden="true" /></h1>
        <p>Tips, strategies, builds, walkthroughs, and how-tos for the latest games, esports, and gaming gear.</p>
      </div>
    </section>

    <section className="gp-reviews-bar" aria-label="Guide filters"><div className="gp-wrap gp-reviews-bar-inner">
      <nav className="gp-reviews-tabs gp-features-tabs" aria-label="Guide categories">
        {["", ...guideCategories].map((c) => <button key={c || "all"} className={category === c ? "is-active" : ""} aria-pressed={category === c} onClick={() => go({ category: c || undefined })}>{c || "All Guides"}</button>)}
      </nav>
      <div className="gp-reviews-tools">
        <form role="search" onSubmit={(e) => { e.preventDefault(); go({ q: q.trim() || undefined }); }}>
          <label className="sr-only" htmlFor="gp-guide-search">Search guides</label>
          <input id="gp-guide-search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search guides…" />
          <button aria-label="Search guides"><Search size={15} /></button>
        </form>
        <label>Sort by<select value={search.sort ?? "latest"} onChange={(e) => go({ sort: e.target.value === "latest" ? undefined : e.target.value })}>{guideSorts.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></label>
      </div>
    </div></section>

    <section className="gp-reviews-main"><div className="gp-wrap gp-features-layout gp-es-layout">
      <div id="guides-grid">
        <SampleNote note={SAMPLE_GUIDE_NOTE} className="gp-review-sample" />
        {!leadItem && smalls.length === 0 ? <div className="gp-news-empty"><h2 className="gp-display">NO GUIDES FOUND</h2><p>Try another category or search.</p><button className="gp-button" onClick={() => { setQ(""); navigate({ to: ".", search: {} }); }}>Clear filters</button></div> : <>
          {leadItem && <GuideCard g={leadItem} lead />}
          <div className="gp-features-grid">{smalls.map((g) => <GuideCard key={g.id} g={g} />)}</div>
        </>}
        {result.pages > 1 && <nav className="gp-news-pagination" aria-label="Guides pagination">
          <button aria-label="Previous page" disabled={result.page === 1} onClick={() => goPage(result.page - 1)}><ChevronLeft size={16} /></button>
          {paginationItems(result.page, result.pages).map((it, i) => it === "…" ? <span key={`e${i}`}>…</span> : <button key={it} className={it === result.page ? "is-active" : ""} aria-current={it === result.page ? "page" : undefined} onClick={() => goPage(it)}>{it}</button>)}
          <button aria-label="Next page" disabled={result.page === result.pages} onClick={() => goPage(result.page + 1)}><ChevronRight size={16} /></button>
        </nav>}
      </div>
      <aside className="gp-reviews-aside">
        <div className="gp-aside-panel gp-es-panel"><h2 className="gp-aside-title"><BookOpen size={22} />POPULAR GUIDES</h2>
          <ul className="gp-popular-guides">{popularGuides().map((g) => <li key={g.id}><Link to="/guides/$slug" params={{ slug: g.slug }}><img src={g.featuredImage} alt="" width={96} height={60} loading="lazy" /><span>{g.title}</span><span className="gp-round-arrow"><ArrowRight size={15} /></span></Link></li>)}</ul></div>
        <div className="gp-aside-panel gp-es-panel"><h2 className="gp-aside-title"><Gamepad2 size={22} />GUIDE CATEGORIES</h2>
          <ul className="gp-guide-cats">{guideCategories.map((c) => { const Icon = icons[c]; return <li key={c}><button onClick={() => { go({ category: c }); document.getElementById("guides-grid")?.scrollIntoView({ behavior: "smooth" }); }}><Icon size={26} strokeWidth={1.5} /><span><b>{c}</b><small>{guideCategoryText[c]}</small></span><ChevronRight size={18} /></button></li>; })}</ul></div>
      </aside>
    </div></section>

    <section className="gp-wrap gp-es-section"><Title>TRENDING GUIDE SERIES</Title>
      <div className="gp-es-three">{guideSeries.map((s) => <SeriesCard key={s.slug} s={s} />)}</div></section>

  </div>;
}

function Shell({ children }: { children: ReactNode }) {
  return <article className="gp-page gp-paper gp-review-article"><div className="gp-wrap gp-article"><Link to="/guides" className="gp-text-link"><ArrowLeft size={16} /> Back to guides</Link>{children}</div></article>;
}
export function GuideArticle({ g }: { g: Guide }) {
  const [copied, setCopied] = useState(false);
  const s = g.series ? findSeries(g.series) : undefined;
  const related = guides.filter((x) => x.id !== g.id && (x.game === g.game || x.category === g.category)).slice(0, 4);
  const trending: TrendingStory[] = guides.filter((x) => x.status === "published" && x.id !== g.id).sort((a, b) => b.views - a.views).slice(0, 4).map((x) => ({
    id: x.id, title: x.title, meta: `${fmt(x.publishedAt)} · ${x.author}`, link: { to: "/guides/$slug", slug: x.slug },
  }));
  return <Shell>
    <ArticleLayout section="Guides" trending={trending}>
      <div className="gp-article-meta"><span className="gp-badge">{g.category}</span></div>
      <h1 className="gp-display">{g.title}</h1><p className="gp-article-deck">{g.excerpt}</p>
      <SampleNote note={SAMPLE_GUIDE_NOTE} />
      <ArticleByline author={g.author} meta={`${fmt(g.publishedAt)} · ${g.readTime} min read · ${g.game}`} />
      <img className="gp-article-cover" src={g.featuredImage} alt={g.title} width={1280} height={720} fetchPriority="high" />
      <div className="gp-article-body"><RichBody html={g.contentHtml} paragraphs={g.content} />{s && <p>Part of the <Link to="/guides/series/$slug" params={{ slug: s.slug }}>{s.name} guide series</Link>.</p>}</div>
      <div className="gp-article-sharing"><button className="gp-button" onClick={() => { navigator.clipboard?.writeText(window.location.href); setCopied(true); }}>{copied ? "Link copied" : "Copy guide link"}</button></div>
      <h2 className="gp-display gp-related-title">RELATED GUIDES</h2>
      <div className="gp-features-grid">{related.map((x) => <GuideCard key={x.id} g={x} />)}</div>
    </ArticleLayout>
  </Shell>;
}
export function SeriesView({ s }: { s: GuideSeries }) {
  return <Shell>
    <div className="gp-article-meta"><span className="gp-badge">Guide Series</span></div>
    <h1 className="gp-display">{s.name}</h1><p className="gp-article-deck">{s.description}</p>
    <SampleNote note={SAMPLE_GUIDE_NOTE} />
    <img className="gp-article-cover" src={s.image} alt="" width={1280} height={720} fetchPriority="high" />
    <h2 className="gp-display gp-related-title">GUIDES IN THIS SERIES</h2>
    <div className="gp-features-grid">{guidesInSeries(s.slug).map((x) => <GuideCard key={x.id} g={x} />)}</div>
  </Shell>;
}
