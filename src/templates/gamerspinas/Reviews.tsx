import { RichBody } from "./RichBody";
import { ArticleByline, ArticleLayout, type TrendingStory } from "./ArticleLayout";
import { SampleNote } from "./SampleNote";
import { Link, getRouteApi } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Clock3, Crown, Gamepad2, Cpu, Headphones, Keyboard, LibraryBig, Search, Award, Check, X, ArrowLeft } from "lucide-react";
import { discoverReviews, featuredReview, relatedReviews, reviewCategories, reviewSorts, reviews, scoreLabel, scoreTiers, SAMPLE_REVIEW_NOTE, type Review } from "@/core/reviews";
import { paginationItems } from "@/core/news-discovery";
import hero from "@/assets/review-hero.webp.asset.json";
import "./reviews.css";

const route = getRouteApi("/reviews/");
const fmt = (iso: string) => new Intl.DateTimeFormat("en", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }).format(Date.parse(iso));

export function ScoreBadge({ score, size = "sm" }: { score: number; size?: "sm" | "lg" }) {
  return <span className={`gp-score gp-score-${size}`} aria-label={`Score ${score.toFixed(1)} out of 10, ${scoreLabel(score)}`}><b>{score.toFixed(1)}</b><small>/10</small></span>;
}
function ReviewCard({ review }: { review: Review }) {
  return <Link to="/reviews/$slug" params={{ slug: review.slug }} className="gp-review-card">
    <div className="gp-review-image">{review.featuredImage ? <img src={review.featuredImage} alt="" width={800} height={450} loading="lazy" /> : <Gamepad2 size={48} />}<ScoreBadge score={review.score} /></div>
    <div className="gp-review-copy"><span className="gp-badge">{review.category}</span><h3>{review.title}</h3><p className="gp-review-meta"><Clock3 size={12} />{fmt(review.publishedAt)} · {review.readTime} min read</p></div>
  </Link>;
}
const categoryCards = [
  ["Games", Gamepad2, "In-depth reviews of the latest and biggest games."],
  ["Hardware", Cpu, "Reviews on PCs, laptops, and gaming hardware."],
  ["Accessories", Headphones, "Mice, keyboards, headsets, and more."],
  ["Peripherals", Keyboard, "Gaming gear that enhances your setup and play."],
  ["", LibraryBig, "Browse our complete library of reviews."],
] as const;

export function ReviewsPage() {
  const search = route.useSearch();
  const navigate = route.useNavigate();
  const [q, setQ] = useState(search.q ?? "");
  const category = search.category ?? "";
  const result = discoverReviews(reviews, { category, sort: search.sort, q: search.q, min: search.min, page: search.page });
  const featured = featuredReview();
  const latest = discoverReviews(reviews, { sort: "latest", perPage: 3 }).reviews;
  const go = (patch: Record<string, unknown>) => navigate({ to: ".", search: (prev) => ({ ...prev, page: undefined, ...patch }), resetScroll: false });
  const goPage = (page: number) => { navigate({ to: ".", search: (prev) => ({ ...prev, page }), resetScroll: false }); document.getElementById("reviews-grid")?.scrollIntoView({ behavior: "smooth", block: "start" }); };

  return <div className="gp-page gp-reviews-page">
    <section className="gp-reviews-hero">
      <img src={hero.url} alt="White game controller and lime gaming headset" width={1400} height={600} fetchPriority="high" />
      <div className="gp-wrap gp-reviews-hero-copy">
        <h1 className="gp-display">REVIEWS<Crown className="gp-reviews-crown" aria-hidden="true" /></h1>
        <p>In-depth, honest, and Filipino-focused reviews on the latest games, hardware, and gear.</p>
      </div>
    </section>

    <section className="gp-reviews-bar" aria-label="Review filters">
      <div className="gp-wrap gp-reviews-bar-inner">
        <nav className="gp-reviews-tabs" aria-label="Review categories">
          {["", ...reviewCategories].map((c) => <button key={c || "all"} className={category === c ? "is-active" : ""} aria-pressed={category === c} onClick={() => go({ category: c || undefined })}>{c || "All Reviews"}</button>)}
        </nav>
        <div className="gp-reviews-tools">
          <form role="search" onSubmit={(e) => { e.preventDefault(); go({ q: q.trim() || undefined }); }}>
            <label className="sr-only" htmlFor="gp-review-search">Search reviews</label>
            <input id="gp-review-search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search reviews…" />
            <button aria-label="Search reviews"><Search size={15} /></button>
          </form>
          <label>Score
            <select value={search.min ?? ""} onChange={(e) => go({ min: e.target.value ? Number(e.target.value) : undefined })}>
              <option value="">Any score</option>
              {scoreTiers.slice(0, 5).map((t) => <option key={t.min} value={t.min}>{t.min.toFixed(1)}+ {t.label}</option>)}
            </select>
          </label>
          <label>Sort by
            <select value={search.sort ?? "latest"} onChange={(e) => go({ sort: e.target.value === "latest" ? undefined : e.target.value })}>
              {reviewSorts.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </select>
          </label>
        </div>
      </div>
    </section>

    <section className="gp-reviews-main">
      <div className="gp-wrap gp-reviews-layout">
        <div id="reviews-grid">
          <SampleNote note={SAMPLE_REVIEW_NOTE} className="gp-review-sample" />
          {result.total === 0 ? <div className="gp-news-empty"><h2 className="gp-display">NO REVIEWS FOUND</h2><p>Try another category, score or search.</p><button className="gp-button" onClick={() => { setQ(""); navigate({ to: ".", search: {} }); }}>Clear filters</button></div>
            : <div className="gp-reviews-grid">{result.reviews.map((r) => <ReviewCard key={r.id} review={r} />)}</div>}
          {result.pages > 1 && <nav className="gp-news-pagination" aria-label="Reviews pagination">
            <button aria-label="Previous page" disabled={result.page === 1} onClick={() => goPage(result.page - 1)}><ChevronLeft size={16} /></button>
            {paginationItems(result.page, result.pages).map((it, i) => it === "…" ? <span key={`e${i}`}>…</span> : <button key={it} className={it === result.page ? "is-active" : ""} aria-current={it === result.page ? "page" : undefined} onClick={() => goPage(it)}>{it}</button>)}
            <button aria-label="Next page" disabled={result.page === result.pages} onClick={() => goPage(result.page + 1)}><ChevronRight size={16} /></button>
          </nav>}
        </div>
        <aside className="gp-reviews-aside">
          <div className="gp-aside-panel"><h2 className="gp-display">REVIEW SCORES</h2>
            <ul className="gp-score-guide">{scoreTiers.map((t) => <li key={t.label}><b>{t.range}</b><span>{t.label}</span></li>)}</ul></div>
          <div className="gp-aside-panel"><h2 className="gp-display">LATEST REVIEWS</h2>
            <ul className="gp-latest-reviews">{latest.map((r) => <li key={r.id}><Link to="/reviews/$slug" params={{ slug: r.slug }}>{r.featuredImage && <img src={r.featuredImage} alt="" width={96} height={64} loading="lazy" />}<span>{r.title}</span><ScoreBadge score={r.score} /></Link></li>)}</ul></div>
        </aside>
      </div>
    </section>

    {featured && <section className="gp-featured-review-wrap"><div className="gp-wrap">
      <Link to="/reviews/$slug" params={{ slug: featured.slug }} className="gp-featured-review">
        <div className="gp-featured-review-img">{featured.featuredImage && <img src={featured.featuredImage} alt="" width={1400} height={788} loading="lazy" />}</div>
        <div className="gp-featured-review-copy"><span className="gp-badge">Featured Review</span><h2>{featured.title}</h2><p>{featured.excerpt}</p><p className="gp-review-meta"><Clock3 size={12} />{fmt(featured.publishedAt)} · {featured.readTime} min read</p><span className="gp-text-link">Read review <ArrowRight size={16} /></span></div>
        <div className="gp-featured-review-score"><Award className="gp-laurel" aria-hidden="true" strokeWidth={1.2} /><ScoreBadge score={featured.score} size="lg" /><strong>Editor's Choice</strong></div>
      </Link></div></section>}

    <section className="gp-review-cats"><div className="gp-wrap">
      <h2 className="gp-display gp-underlined">REVIEW CATEGORIES</h2>
      <div className="gp-review-cats-grid">{categoryCards.map(([c, Icon, text]) => <Link key={c || "all"} to="/reviews" search={c ? { category: c } : {}} className="gp-review-cat"><Icon strokeWidth={1.4} /><h3>{c || "All Reviews"}</h3><p>{text}</p><ArrowUpRight size={18} className="gp-review-cat-arrow" /></Link>)}</div>
    </div></section>

  </div>;
}

export function ReviewArticle({ review }: { review: Review }) {
  const related = relatedReviews(review, 4);
  const trending: TrendingStory[] = reviews.filter((r) => r.status === "published" && r.id !== review.id).sort((a, b) => b.views - a.views).slice(0, 4).map((r) => ({
    id: r.id, title: r.title, meta: `${fmt(r.publishedAt)} · ${r.author}`, link: { to: "/reviews/$slug", slug: r.slug },
  }));
  return <article className="gp-page gp-paper gp-review-article"><div className="gp-wrap gp-article">
    <Link to="/reviews" className="gp-text-link"><ArrowLeft size={16} /> Back to reviews</Link>
    <ArticleLayout section="Reviews" trending={trending}>
      <div className="gp-article-meta"><span className="gp-badge">{review.category}</span></div>
      <h1 className="gp-display">{review.title}</h1>
      <p className="gp-article-deck">{review.excerpt}</p>
      <SampleNote note={SAMPLE_REVIEW_NOTE} />
      <ArticleByline author={review.author} meta={`${fmt(review.publishedAt)} · ${review.readTime} min read · ${review.platform}`} />
      <div className="gp-review-hero-row">{review.featuredImage && <img className="gp-article-cover" src={review.featuredImage} alt={review.title} width={1200} height={675} fetchPriority="high" />}
        <div className="gp-review-scorecard"><ScoreBadge score={review.score} size="lg" /><strong>{scoreLabel(review.score)}</strong></div></div>
      <div className="gp-article-body">
        <RichBody intro html={review.contentHtml} paragraphs={review.content} />
        <div className="gp-pros-cons"><div><h3>Pros</h3><ul>{review.pros.map((p) => <li key={p}><Check size={16} />{p}</li>)}</ul></div><div><h3>Cons</h3><ul>{review.cons.map((p) => <li key={p}><X size={16} />{p}</li>)}</ul></div></div>
        <h2>Final verdict</h2><div className="gp-verdict"><ScoreBadge score={review.score} /><p>{review.verdict}</p></div>
      </div>
      <h2 className="gp-display gp-related-title">RELATED REVIEWS</h2>
      <div className="gp-reviews-grid gp-related-reviews">{related.map((r) => <ReviewCard key={r.id} review={r} />)}</div>
    </ArticleLayout>
  </div></article>;
}
