import { Link, getRouteApi } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Crown,
  SlidersHorizontal,
  X,
  Clock3,
  Gamepad2,
} from "lucide-react";
import type { BlogPageData, Post } from "@/core/contracts";
import {
  discoverNews,
  newsCategories,
  newsPlatforms,
  paginationItems,
} from "@/core/news-discovery";
import { isSamplePost } from "@/core/gaming-samples";
import { Badge } from "./Shared";
import hero from "@/assets/news-banner-background.png.asset.json";
import titleArt from "@/assets/news-banner-title.png.asset.json";
import crownArt from "@/assets/news-banner-crown.png.asset.json";
import { BannerLettering } from "./BannerLettering";
import "./news.css";
const newsRoute = getRouteApi("/news/");
function NewsMeta({ post }: { post: Post }) {
  const date = Date.parse(post.published_at);
  return (
    <div className="gp-news-meta">
      <Clock3 size={12} />
      <span>
        {isSamplePost(post) ? "Sample · " : ""}
        {Number.isFinite(date)
          ? new Intl.DateTimeFormat("en", {
              month: "short",
              day: "numeric",
              timeZone: "UTC",
            }).format(date)
          : "Date pending"}
      </span>
      <span>·</span>
      <span>By {post.author_name || "SavePHoint Staff"}</span>
    </div>
  );
}
export function EditorialCard({
  post,
  variant = "grid",
}: {
  post: Post;
  variant?: "lead" | "compact" | "grid";
}) {
  return (
    <Link
      to="/news/$slug"
      params={{ slug: post.slug }}
      className={`gp-editorial gp-editorial-${variant}`}
    >
      <div className="gp-editorial-image">
        {post.featured_image ? (
          <img src={post.featured_image} alt="" width={800} height={450} loading="lazy" />
        ) : (
          <Gamepad2 size={48} />
        )}
      </div>
      <div className="gp-editorial-copy">
        <Badge>{post.category}</Badge>
        <h2>{post.title}</h2>
        {variant !== "compact" && <p>{post.excerpt}</p>}
        <NewsMeta post={post} />
      </div>
    </Link>
  );
}
function NewsHero() {
  return (
    <section className="gp-news-hero">
      <img
        className="gp-news-hero-band"
        src={hero.url}
        alt="Gamer wearing lime-accented headphones"
        width={1920}
        height={280}
        fetchPriority="high"
      />
      <BannerLettering title={titleArt.url} crown={crownArt.url} height={280} />
      <div className="gp-wrap gp-news-hero-inner">
        <h1 className="gp-display">
          GAMING
          <br />
          <span className="gp-highlight">NEWS</span>
          <Crown aria-hidden="true" />
        </h1>
        <p>
          The latest gaming news, updates,
          <br /> releases, and events — for Filipino gamers.
          <span className="gp-scribble" />
        </p>
        <div className="gp-checkers" aria-hidden="true" />
      </div>
    </section>
  );
}
export function News({ data }: { data: BlogPageData }) {
  const search = newsRoute.useSearch(),
    navigate = newsRoute.useNavigate();
  const selectedCategories = search.categories?.length
    ? search.categories
    : search.category
      ? [search.category]
      : [];
  const [categories, setCategories] = useState<string[]>(selectedCategories),
    [platforms, setPlatforms] = useState<string[]>(search.platforms ?? []),
    [drawer, setDrawer] = useState(false);
  useEffect(() => {
    setCategories(
      search.categories?.length ? search.categories : search.category ? [search.category] : [],
    );
    setPlatforms(search.platforms ?? []);
  }, [search.category, search.categories, search.platforms]);
  const result = discoverNews(data.posts, search);
  const featured = result.all.slice(0, 4);
  const changePage = (page: number) =>
    navigate({ to: ".", search: (prev) => ({ ...prev, page }), resetScroll: false });
  const chooseCategory = (category: string) =>
    navigate({
      to: ".",
      search: (prev) => ({ ...prev, category, categories: [], page: 1 }),
      resetScroll: false,
    });
  const clear = () => {
    setCategories([]);
    setPlatforms([]);
    navigate({ to: ".", search: { q: "", category: "" }, resetScroll: false });
  };
  const toggle = (values: string[], value: string) =>
    values.includes(value) ? values.filter((v) => v !== value) : [...values, value];
  return (
    <div className="gp-page gp-news-page">
      <NewsHero />
      <section className="gp-news-top gp-paper gp-torn">
        <div className="gp-wrap">
          <div className="gp-news-toolbar">
            <nav aria-label="Breadcrumb" className="gp-breadcrumb">
              <Link to="/">Home</Link>
              <ChevronRight size={12} />
              <span>News</span>
            </nav>
            <nav className="gp-news-tabs" aria-label="News categories">
              {["All News", ...newsCategories].map((c) => (
                <button
                  key={c}
                  className={
                    c === "All News"
                      ? !selectedCategories.length
                        ? "is-active"
                        : ""
                      : selectedCategories.length === 1 && selectedCategories[0] === c
                        ? "is-active"
                        : ""
                  }
                  aria-pressed={
                    c === "All News"
                      ? !selectedCategories.length
                      : selectedCategories.length === 1 && selectedCategories[0] === c
                  }
                  onClick={() => chooseCategory(c === "All News" ? "" : c)}
                >
                  {c}
                </button>
              ))}
            </nav>
            <label className="gp-news-sort">
              Sort by:{" "}
              <select
                aria-label="Sort news"
                value={["oldest", "popular"].includes(search.sort ?? "") ? search.sort : "latest"}
                onChange={(e) =>
                  navigate({
                    to: ".",
                    search: (prev) => ({ ...prev, sort: e.target.value, page: 1 }),
                    resetScroll: false,
                  })
                }
              >
                <option value="latest">Latest</option>
                <option value="oldest">Oldest</option>
                <option value="popular">Most Popular</option>
              </select>
            </label>
          </div>
          {data.posts.some(isSamplePost) && (
            <p className="gp-demo-note">
              PREVIEW EDITION · Demonstration stories and AI-generated artwork. Not verified news.
            </p>
          )}
          {data.loading ? (
            <p className="gp-empty" role="status">
              Loading news…
            </p>
          ) : featured.length ? (
            <div className="gp-news-featured">
              <EditorialCard post={featured[0]!} variant="lead" />
              <div className="gp-news-stack">
                {featured.slice(1).map((p) => (
                  <EditorialCard key={p.id} post={p} variant="compact" />
                ))}
              </div>
            </div>
          ) : (
            <p className="gp-empty">No stories match your filters. Try clearing them.</p>
          )}
        </div>
      </section>
      <section className="gp-news-bottom">
        <div className="gp-wrap gp-news-layout">
          <button
            className="gp-button gp-filter-toggle"
            onClick={() => setDrawer(!drawer)}
            aria-expanded={drawer}
            aria-controls="news-filters"
          >
            <SlidersHorizontal size={16} />
            Filter News
          </button>
          <aside
            id="news-filters"
            className={`gp-news-sidebar gp-paper ${drawer ? "is-open" : ""}`}
            aria-label="Filter news"
          >
            <div className="gp-filter-title">
              <h2 className="gp-display gp-underlined">FILTER NEWS</h2>
              <button
                className="gp-icon-button gp-filter-close"
                aria-label="Close filters"
                onClick={() => setDrawer(false)}
              >
                <X size={20} />
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                navigate({
                  to: ".",
                  search: (prev) => ({ ...prev, category: "", categories, platforms, page: 1 }),
                  resetScroll: false,
                });
                setDrawer(false);
              }}
            >
              <fieldset>
                <legend>BY CATEGORY</legend>
                <label>
                  <input
                    type="checkbox"
                    checked={!categories.length}
                    onChange={() => setCategories([])}
                  />
                  All News <span>({data.posts.length})</span>
                </label>
                {newsCategories.map((c) => (
                  <label key={c}>
                    <input
                      type="checkbox"
                      checked={categories.includes(c)}
                      onChange={() => setCategories(toggle(categories, c))}
                    />
                    {c}
                    <span>({data.posts.filter((p) => p.category === c).length})</span>
                  </label>
                ))}
              </fieldset>
              <fieldset>
                <legend>BY PLATFORM</legend>
                {newsPlatforms.map((p) => (
                  <label key={p}>
                    <input
                      type="checkbox"
                      checked={platforms.includes(p)}
                      onChange={() => setPlatforms(toggle(platforms, p))}
                    />
                    {p}
                  </label>
                ))}
              </fieldset>
              <div className="gp-filter-actions">
                <button className="gp-button" type="submit">
                  <SlidersHorizontal size={14} />
                  Apply Filters
                </button>
                <button type="button" className="gp-clear" onClick={clear}>
                  Clear All
                </button>
              </div>
            </form>
          </aside>
          <div className="gp-news-results">
            <div className="gp-results-tools">
              <p role="status">
                {data.loading
                  ? "Loading stories…"
                  : `${result.total} stories · Page ${result.page} of ${result.pages}`}
              </p>
              <input
                aria-label="Search news"
                placeholder="Search news…"
                value={search.q}
                onChange={(e) =>
                  navigate({
                    to: ".",
                    search: (prev) => ({ ...prev, q: e.target.value, page: 1 }),
                    resetScroll: false,
                  })
                }
              />
            </div>
            <div className="gp-news-grid" aria-label="News articles">
              {result.posts.map((p) => (
                <EditorialCard key={p.id} post={p} />
              ))}
            </div>
            {!data.loading && !result.total && (
              <div className="gp-news-empty">
                <h2>No stories found</h2>
                <p>Try a different search or filter combination.</p>
                <button className="gp-button" onClick={clear}>
                  Clear All Filters
                </button>
              </div>
            )}
            {result.total > 0 && (
              <nav className="gp-news-pagination" aria-label="News pagination">
                <button
                  aria-label="Previous page"
                  disabled={result.page === 1}
                  onClick={() => changePage(result.page - 1)}
                >
                  <ChevronLeft size={18} />
                </button>
                {paginationItems(result.page, result.pages).map((item, i) =>
                  item === "…" ? (
                    <span key={`gap-${i}`}>…</span>
                  ) : (
                    <button
                      key={item}
                      aria-label={`Page ${item}`}
                      aria-current={item === result.page ? "page" : undefined}
                      className={item === result.page ? "is-active" : ""}
                      onClick={() => changePage(item)}
                    >
                      {item}
                    </button>
                  ),
                )}
                <button
                  aria-label="Next page"
                  disabled={result.page === result.pages}
                  onClick={() => changePage(result.page + 1)}
                >
                  <ChevronRight size={18} />
                </button>
              </nav>
            )}
          </div>
        </div>
        <div className="gp-checkers gp-news-bottom-checkers" aria-hidden="true" />
      </section>
    </div>
  );
}
