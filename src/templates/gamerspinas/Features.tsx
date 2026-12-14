import { RichBody } from "./RichBody";
import { ArticleByline, ArticleLayout, type TrendingStory } from "./ArticleLayout";
import { SampleNote } from "./SampleNote";
import { Link, getRouteApi } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, BarChart3, CalendarDays, ChevronLeft, ChevronRight, Clock3, Crown, Gamepad2, Layers, MessageSquareText, Mic, Search, Users, Zap, MessageCircle } from "lucide-react";
import { discoverFeatures, editorsPicks, featureCategories, featureSorts, features, interviewFeature, leadFeature, relatedFeatures, seriesFeature, SAMPLE_FEATURE_NOTE, type Feature } from "@/core/features";
import { paginationItems } from "@/core/news-discovery";
import hero from "@/assets/feature-hero.webp.asset.json";
import "./reviews.css";
import "./features.css";

const route = getRouteApi("/features/");
const fmt = (iso: string) => new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }).format(Date.parse(iso));
function Meta({ f }: { f: Feature }) { return <p className="gp-feature-meta"><CalendarDays size={13} />{fmt(f.publishedAt)}<span aria-hidden="true">|</span><Clock3 size={13} />{f.readTime} min read</p>; }
function Img({ f, w = 800, h = 450, eager = false }: { f: Feature; w?: number; h?: number; eager?: boolean }) {
  return f.featuredImage ? <img src={f.featuredImage} alt="" width={w} height={h} loading={eager ? undefined : "lazy"} /> : <Gamepad2 size={40} />;
}
function FeatureCard({ f, lead = false }: { f: Feature; lead?: boolean }) {
  return <Link to="/features/$slug" params={{ slug: f.slug }} className={lead ? "gp-feature-card gp-feature-lead" : "gp-feature-card"}>
    <div className="gp-feature-img"><Img f={f} w={lead ? 1400 : 800} h={lead ? 788 : 450} eager={lead} /></div>
    <div className="gp-feature-copy"><span className="gp-badge">{lead ? "Feature Story" : f.category}</span>{lead ? <h2>{f.title}</h2> : <h3>{f.title}</h3>}{lead && <p>{f.excerpt}</p>}<Meta f={f} /></div>
  </Link>;
}
const catCards = [["Industry", BarChart3, "Trends, business, and the big picture in gaming."], ["Culture", Users, "Gaming communities, trends, and lifestyle."], ["Interviews", Mic, "Conversations with developers, players, and industry figures."], ["Opinion", MessageCircle, "Editorial takes and perspectives on the latest in gaming."], ["Analysis", Search, "Deeper looks at games, trends, and their impact."], ["", Layers, "Browse our complete library of features."]] as const;

export function FeaturesPage() {
  const search = route.useSearch(), navigate = route.useNavigate();
  const [q, setQ] = useState(search.q ?? "");
  const category = search.category ?? "";
  const filtered = !!(category || search.q || (search.sort && search.sort !== "latest"));
  const lead = leadFeature();
  const pool = filtered ? features : features.filter((f) => f.id !== lead?.id && !f.series && !f.interview);
  const result = discoverFeatures(pool, { category, sort: search.sort, q: search.q, page: search.page, perPage: filtered ? 5 : 4 });
  const showLead = !filtered && result.page === 1 && lead;
  const [first, ...rest] = result.items;
  const leadItem = showLead ? lead : filtered ? first : undefined;
  const smalls = showLead ? result.items : filtered ? rest : result.items;
  const series = seriesFeature(), interview = interviewFeature(), picks = editorsPicks();
  const heroImg = useRef<HTMLImageElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onScroll = () => { if (heroImg.current) heroImg.current.style.transform = `translateY(${Math.min(window.scrollY, 400) * 0.12}px)`; };
    window.addEventListener("scroll", onScroll, { passive: true }); return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const go = (patch: Record<string, unknown>) => navigate({ to: ".", search: (prev) => ({ ...prev, page: undefined, ...patch }), resetScroll: false });
  const goPage = (page: number) => { navigate({ to: ".", search: (prev) => ({ ...prev, page }), resetScroll: false }); document.getElementById("features-grid")?.scrollIntoView({ behavior: "smooth" }); };

  return <div className="gp-page gp-reviews-page gp-features-page">
    <section className="gp-features-hero">
      <img ref={heroImg} src={hero.url} alt="Collage of a controller, a fantasy castle and an esports arena beside a gamer wearing headphones" width={1904} height={816} fetchPriority="high" />
      <div className="gp-checkers gp-features-checkers" aria-hidden="true" />
      <div className="gp-wrap gp-features-hero-copy">
        <h1 className="gp-display"><span className="gp-highlight">FEATURES</span><Crown className="gp-features-crown" aria-hidden="true" /></h1>
        <p>In-depth stories, analysis, interviews, and long-form features on the games, people, and culture that shape the Filipino gaming scene.</p>
        <span className="gp-scribble" aria-hidden="true" />
      </div>
    </section>

    <section className="gp-reviews-bar" aria-label="Feature filters"><div className="gp-wrap gp-reviews-bar-inner">
      <nav className="gp-reviews-tabs gp-features-tabs" aria-label="Feature categories">
        {["", ...featureCategories].map((c) => <button key={c || "all"} className={category === c ? "is-active" : ""} aria-pressed={category === c} onClick={() => go({ category: c || undefined })}>{c || "All Features"}</button>)}
      </nav>
      <div className="gp-reviews-tools">
        <form role="search" onSubmit={(e) => { e.preventDefault(); go({ q: q.trim() || undefined }); }}>
          <label className="sr-only" htmlFor="gp-feature-search">Search features</label>
          <input id="gp-feature-search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search features…" />
          <button aria-label="Search features"><Search size={15} /></button>
        </form>
        <label>Sort by<select value={search.sort ?? "latest"} onChange={(e) => go({ sort: e.target.value === "latest" ? undefined : e.target.value })}>{featureSorts.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></label>
      </div>
    </div></section>

    <section className="gp-reviews-main"><div className="gp-wrap gp-features-layout">
      <div id="features-grid">
        <SampleNote note={SAMPLE_FEATURE_NOTE} className="gp-review-sample" />
        {result.total === 0 && !showLead ? <div className="gp-news-empty"><h2 className="gp-display">NO FEATURES FOUND</h2><p>Try another category or search.</p><button className="gp-button" onClick={() => { setQ(""); navigate({ to: ".", search: {} }); }}>Clear filters</button></div> : <>
          {leadItem && <FeatureCard f={leadItem} lead />}
          <div className="gp-features-grid">{smalls.map((f) => <FeatureCard key={f.id} f={f} />)}</div>
        </>}
        {result.pages > 1 && <nav className="gp-news-pagination" aria-label="Features pagination">
          <button aria-label="Previous page" disabled={result.page === 1} onClick={() => goPage(result.page - 1)}><ChevronLeft size={16} /></button>
          {paginationItems(result.page, result.pages).map((it, i) => it === "…" ? <span key={`e${i}`}>…</span> : <button key={it} className={it === result.page ? "is-active" : ""} aria-current={it === result.page ? "page" : undefined} onClick={() => goPage(it)}>{it}</button>)}
          <button aria-label="Next page" disabled={result.page === result.pages} onClick={() => goPage(result.page + 1)}><ChevronRight size={16} /></button>
        </nav>}
      </div>
      <aside className="gp-reviews-aside">
        {series && <div className="gp-aside-panel"><h2 className="gp-aside-title"><Crown size={22} />FEATURED SERIES</h2>
          <Link to="/features/$slug" params={{ slug: series.slug }} className="gp-series">
            <div className="gp-series-img"><Img f={series} w={900} h={506} /><span className="gp-display">THE<br />FILIPINO<br /><span className="gp-highlight">ESPORTS</span><br />STORY</span></div>
            <p>{series.excerpt}</p><span className="gp-series-arrow" aria-label="Read the series"><ArrowRight size={18} /></span>
          </Link></div>}
        <div className="gp-aside-panel"><h2 className="gp-aside-title"><Zap size={22} />EDITOR'S PICKS</h2>
          <ul className="gp-latest-reviews gp-picks">{picks.map((f) => <li key={f.id}><Link to="/features/$slug" params={{ slug: f.slug }}><Img f={f} w={96} h={64} /><span>{f.title}<small><Clock3 size={11} />{f.readTime} min read</small></span></Link></li>)}</ul></div>
      </aside>
    </div></section>

    {interview && <section className="gp-wrap gp-interview-wrap">
      <Link to="/features/$slug" params={{ slug: interview.slug }} className="gp-interview">
        <div className="gp-interview-img"><Img f={interview} w={1200} h={675} /></div>
        <div className="gp-interview-copy"><span className="gp-badge">Featured Interview</span><h2>{interview.title}</h2><p>{interview.excerpt}</p><Meta f={interview} /></div>
        <MessageSquareText className="gp-interview-bubble" aria-hidden="true" strokeWidth={1.4} />
        <div className="gp-checkers gp-interview-checkers" aria-hidden="true" />
      </Link>
    </section>}

    <section className="gp-feature-cats"><div className="gp-wrap">
      <h2 className="gp-display"><Crown aria-hidden="true" />FEATURE CATEGORIES</h2>
      <div className="gp-feature-cats-grid">{catCards.map(([c, Icon, text]) => <Link key={c || "all"} to="/features" search={c ? { category: c } : {}} className="gp-review-cat"><Icon strokeWidth={1.5} /><h3>{c || "All Features"}</h3><p>{text}</p><ArrowRight size={18} className="gp-review-cat-arrow" /></Link>)}</div>
    </div></section>

  </div>;
}

export function FeatureArticle({ feature }: { feature: Feature }) {
  const share = (url: string) => window.open(url, "_blank", "noopener,noreferrer");
  const [copied, setCopied] = useState(false);
  const trending: TrendingStory[] = features.filter((f) => f.status === "published" && f.id !== feature.id).sort((a, b) => b.views - a.views).slice(0, 4).map((f) => ({
    id: f.id, title: f.title, meta: `${fmt(f.publishedAt)} · ${f.author}`, link: { to: "/features/$slug", slug: f.slug },
  }));
  return <article className="gp-page gp-paper gp-review-article"><div className="gp-wrap gp-article">
    <Link to="/features" className="gp-text-link"><ArrowLeft size={16} /> Back to features</Link>
    <ArticleLayout section="Features" trending={trending}>
      <div className="gp-article-meta"><span className="gp-badge">{feature.category}</span></div>
      <h1 className="gp-display">{feature.title}</h1>
      <p className="gp-article-deck">{feature.excerpt}</p>
      <SampleNote note={SAMPLE_FEATURE_NOTE} />
      <ArticleByline author={feature.author} meta={`${fmt(feature.publishedAt)} · ${feature.readTime} min read`} />
      {feature.featuredImage && <img className="gp-article-cover" src={feature.featuredImage} alt={feature.title} width={1200} height={675} fetchPriority="high" />}
      <div className="gp-article-body"><RichBody intro html={feature.contentHtml} paragraphs={feature.content} /></div>
      <div className="gp-article-sharing">
        <button className="gp-button" onClick={() => { navigator.clipboard?.writeText(window.location.href); setCopied(true); }}>{copied ? "Link copied" : "Copy article link"}</button>
        <button className="gp-button" onClick={() => share(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`)}>Share on Facebook</button>
        <button className="gp-button" onClick={() => share(`https://twitter.com/intent/tweet?text=${encodeURIComponent(feature.title)}&url=${encodeURIComponent(window.location.href)}`)}>Share on X</button>
      </div>
      <h2 className="gp-display gp-related-title">RELATED STORIES</h2>
      <div className="gp-features-grid gp-related-features">{relatedFeatures(feature, 4).map((f) => <FeatureCard key={f.id} f={f} />)}</div>
    </ArticleLayout>
  </div></article>;
}
