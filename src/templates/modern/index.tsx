/**
 * MODERN TEMPLATE — clean, card-based contemporary presentation layer.
 * Presentation only: consumes the template contract, no data fetching.
 */
import { useEffect, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Search } from "lucide-react";
import { siteConfig } from "@/config/site";
import { formatDate } from "@/lib/utils";
import { FaqAccordion } from "@/components/FaqAccordion";
import type {
  ArticlePageData,
  AuthorPageData,
  BlogPageData,
  BlogTemplate,
  CategoryPageData,
  HomePageData,
  Post,
  SearchPageData,
} from "@/core/contracts";
import "./styles.css";

function Shell({ children }: { children: ReactNode }) {
  return <div className="tpl-modern">{children}</div>;
}

function Card({ post }: { post: Post }) {
  return (
    <Link to="/blogs/$slug" params={{ slug: post.slug }} className="modern-card group flex flex-col">
      <div className="aspect-[16/10] bg-muted">
        {post.featured_image ? (
          <img src={post.featured_image} alt={post.title} loading="lazy" className="h-full w-full object-cover" />
        ) : (
          <div className="grid h-full w-full place-items-center text-xs text-muted-foreground">No image</div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <span className="modern-pill w-fit bg-muted px-3 py-1 text-muted-foreground">{post.category}</span>
        <h3 className="text-lg font-semibold leading-snug text-foreground">{post.title}</h3>
        {post.excerpt && <p className="line-clamp-2 text-sm text-muted-foreground">{post.excerpt}</p>}
        <span className="mt-auto pt-3 text-xs text-muted-foreground">
          {post.published_at ? formatDate(post.published_at) : ""}
        </span>
      </div>
    </Link>
  );
}

function ModernHeader() {
  const [open, setOpen] = useState(false);
  return (
    <Shell>
      <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <Link to="/" className="flex items-center gap-2.5">
            <img src={siteConfig.logo} alt={siteConfig.name} className="h-8 w-8 object-contain" />
            <span className="text-sm font-semibold tracking-tight text-foreground">{siteConfig.name}</span>
          </Link>
          <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
            {siteConfig.navigation.map((l) => (
              <Link key={l.to} to={l.to} className="modern-pill px-4 py-2 text-foreground/70 transition-colors hover:bg-muted hover:text-foreground">
                {l.label}
              </Link>
            ))}
            <Link to="/search" className="modern-pill ml-2 inline-flex items-center gap-1 bg-foreground px-4 py-2 text-background">
              <Search className="h-3.5 w-3.5" /> Search
            </Link>
          </nav>
          <button className="modern-pill border border-border px-3 py-2 md:hidden" onClick={() => setOpen(!open)} aria-expanded={open}>
            {open ? "Close" : "Menu"}
          </button>
        </div>
        {open && (
          <nav className="flex flex-col gap-1 border-t border-border px-5 py-3 md:hidden" aria-label="Mobile">
            {siteConfig.navigation.map((l) => (
              <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="py-2 text-sm text-foreground">{l.label}</Link>
            ))}
          </nav>
        )}
      </header>
    </Shell>
  );
}

function ModernFooter() {
  return (
    <Shell>
      <footer className="border-t border-border bg-muted/40">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <img src={siteConfig.logo} alt={siteConfig.name} className="h-8 w-8 object-contain" />
              <span className="text-sm font-semibold text-foreground">{siteConfig.name}</span>
            </div>
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">{siteConfig.description}</p>
          </div>
          {siteConfig.footerNavigation.map((s) => (
            <div key={s.title}>
              <h2 className="text-sm font-semibold text-foreground">{s.title}</h2>
              <ul className="mt-3 space-y-2">
                {s.links.map((l) => (
                  <li key={l.to}><Link to={l.to} className="text-sm text-muted-foreground hover:text-foreground">{l.label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-border py-5 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} {siteConfig.name}
        </div>
      </footer>
    </Shell>
  );
}

function ModernHome({ data }: { data: HomePageData }) {
  return (
    <Shell>
      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="rounded-3xl bg-muted/60 p-8 sm:p-14">
          <span className="modern-pill bg-foreground px-3 py-1 text-background">{siteConfig.tagline}</span>
          <h1 className="mt-6 max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-6xl">
            {siteConfig.description}
          </h1>
          <Link to="/blogs" className="modern-pill mt-8 inline-flex items-center gap-2 bg-foreground px-6 py-3 text-background">
            Read the blog <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-10">
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { n: data.stats.articles, label: "Articles" },
            { n: data.stats.categories, label: "Topics" },
            { n: data.stats.authors, label: "Authors" },
          ].map((s) => (
            <div key={s.label} className="modern-card p-6">
              <p className="text-3xl font-semibold text-foreground">{s.n}</p>
              <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-24">
        <h2 className="text-xl font-semibold text-foreground">Latest articles</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data.latestPosts.map((p) => <Card key={p.id} post={p} />)}
        </div>
        {!data.loading && data.latestPosts.length === 0 && (
          <p className="py-16 text-center text-muted-foreground">No articles published yet.</p>
        )}
      </section>
    </Shell>
  );
}

function ModernBlog({ data }: { data: BlogPageData }) {
  const [input, setInput] = useState(data.query);
  useEffect(() => setInput(data.query), [data.query]);
  return (
    <Shell>
      <section className="mx-auto max-w-7xl px-5 py-16">
        <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">Blog</h1>
        <form onSubmit={(e) => { e.preventDefault(); data.onQueryChange(input.trim()); }} className="mt-8 flex flex-wrap gap-3">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            aria-label="Search articles"
            placeholder="Search articles"
            className="modern-pill min-w-[16rem] flex-1 border border-border bg-background px-5 py-3 text-sm focus:outline-none"
          />
          <select
            value={data.activeCategory}
            onChange={(e) => data.onCategoryChange(e.target.value)}
            aria-label="Filter by category"
            className="modern-pill border border-border bg-background px-5 py-3 text-sm"
          >
            <option value="">All topics</option>
            {data.categories.map((c) => <option key={c.slug} value={c.name}>{c.name}</option>)}
          </select>
          {(data.query || data.activeCategory) && (
            <button type="button" onClick={() => { setInput(""); data.onClearFilters(); }} className="modern-pill border border-border px-5 py-3">
              Clear
            </button>
          )}
        </form>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data.posts.map((p) => <Card key={p.id} post={p} />)}
        </div>
        {!data.loading && data.posts.length === 0 && <p className="py-16 text-center text-muted-foreground">No results.</p>}
      </section>
    </Shell>
  );
}

function ModernArticle({ data }: { data: ArticlePageData }) {
  const { post } = data;
  if (data.loading) return <Shell><div className="mx-auto max-w-3xl px-5 py-24 text-muted-foreground">Loading…</div></Shell>;
  if (!post) return <Shell><div className="mx-auto max-w-3xl px-5 py-24 text-center"><h1 className="text-3xl font-semibold">Not found</h1></div></Shell>;
  const faqs = Array.isArray(post.faqs) ? post.faqs.filter((f) => f?.question) : [];

  return (
    <Shell>
      <article className="mx-auto max-w-3xl px-5 py-16">
        <span className="modern-pill bg-muted px-3 py-1 text-muted-foreground">{post.category}</span>
        <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl">{post.title}</h1>
        <p className="mt-4 text-sm text-muted-foreground">
          {post.author_name ? `${post.author_name} · ` : ""}{post.published_at ? formatDate(post.published_at) : ""}
        </p>
        {post.featured_image && (
          <img src={post.featured_image} alt={post.title} className="mt-8 aspect-[3/2] w-full rounded-2xl object-cover" />
        )}

        {data.headings.length > 0 && (
          <nav aria-label="Contents" className="modern-card mt-10 p-5">
            <h2 className="text-sm font-semibold text-foreground">On this page</h2>
            <ul className="mt-3 space-y-2">
              {data.headings.map((h) => (
                <li key={h.id} style={{ paddingLeft: `${(h.level - 2) * 0.75}rem` }}>
                  <a href={`#${h.id}`} onClick={(e) => { e.preventDefault(); data.onJumpToHeading(h.id); }} className="text-sm text-muted-foreground hover:text-foreground">
                    {h.text}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <div
          ref={data.contentRef}
          onClickCapture={data.onContentClick}
          className="prose-editor mt-10 leading-relaxed text-foreground"
          dangerouslySetInnerHTML={{ __html: post.content || "<p>No content available.</p>" }}
        />

        <button onClick={data.onCopyLink} className="modern-pill mt-10 border border-border px-5 py-2.5">Copy link</button>

        {faqs.length > 0 && (
          <section className="mt-14">
            <h2 className="text-2xl font-semibold text-foreground">FAQs</h2>
            <div className="mt-5"><FaqAccordion faqs={faqs} /></div>
          </section>
        )}
      </article>

      {data.relatedPosts.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 pb-24">
          <h2 className="text-xl font-semibold text-foreground">Related reading</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            {data.relatedPosts.map((p) => <Card key={p.id} post={p} />)}
          </div>
        </section>
      )}
    </Shell>
  );
}

function ModernCategory({ data }: { data: CategoryPageData }) {
  return (
    <Shell>
      <section className="mx-auto max-w-7xl px-5 py-16">
        <h1 className="text-4xl font-semibold tracking-tight text-foreground">{data.category?.name ?? (data.loading ? "…" : "Not found")}</h1>
        <div className="mt-8 flex flex-wrap gap-2">
          {data.categories.map((c) => (
            <Link key={c.slug} to="/category/$slug" params={{ slug: c.slug }} className={`modern-pill px-4 py-2 ${c.slug === data.category?.slug ? "bg-foreground text-background" : "bg-muted text-muted-foreground"}`}>
              {c.name}
            </Link>
          ))}
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data.posts.map((p) => <Card key={p.id} post={p} />)}
        </div>
      </section>
    </Shell>
  );
}

function ModernAuthor({ data }: { data: AuthorPageData }) {
  return (
    <Shell>
      <section className="mx-auto max-w-7xl px-5 py-16">
        <div className="flex items-center gap-4">
          {data.author?.avatar ? (
            <img src={data.author.avatar} alt={data.author.name} className="h-16 w-16 rounded-full object-cover" />
          ) : (
            <span className="grid h-16 w-16 place-items-center rounded-full bg-muted text-lg font-semibold text-muted-foreground">
              {(data.author?.name ?? "?").slice(0, 1).toUpperCase()}
            </span>
          )}
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-foreground">{data.author?.name ?? (data.loading ? "…" : "Not found")}</h1>
            {data.author?.role && <p className="text-sm text-muted-foreground">{data.author.role}</p>}
          </div>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data.posts.map((p) => <Card key={p.id} post={p} />)}
        </div>
      </section>
    </Shell>
  );
}

function ModernSearch({ data }: { data: SearchPageData }) {
  const [input, setInput] = useState(data.query);
  useEffect(() => setInput(data.query), [data.query]);
  return (
    <Shell>
      <section className="mx-auto max-w-7xl px-5 py-16">
        <h1 className="text-4xl font-semibold tracking-tight text-foreground">Search</h1>
        <form onSubmit={(e) => { e.preventDefault(); data.onQueryChange(input.trim()); }} className="mt-6 max-w-xl">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            aria-label="Search articles"
            placeholder="Search articles"
            className="modern-pill w-full border border-border bg-background px-5 py-3 text-sm focus:outline-none"
          />
        </form>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data.results.map((p) => <Card key={p.id} post={p} />)}
        </div>
        {!data.loading && data.query && data.results.length === 0 && (
          <p className="py-16 text-center text-muted-foreground">No results.</p>
        )}
      </section>
    </Shell>
  );
}

export const modernTemplate: BlogTemplate = {
  id: "modern",
  name: "Modern",
  description: "Contemporary card-based layout with rounded corners, sticky nav and clean spacing.",
  Header: ModernHeader,
  Footer: ModernFooter,
  Home: ModernHome,
  Blog: ModernBlog,
  Article: ModernArticle,
  Category: ModernCategory,
  Author: ModernAuthor,
  Search: ModernSearch,
};

export default modernTemplate;
