/**
 * EDITORIAL TEMPLATE — magazine-style presentation layer.
 * Presentation only: it receives data via the template contract and never
 * touches Supabase, routing logic, or auth.
 */
import { useEffect, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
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
  return <div className="tpl-editorial">{children}</div>;
}

function Kicker({ children }: { children: ReactNode }) {
  return <p className="editorial-kicker text-muted-foreground">{children}</p>;
}

function StoryCard({ post, large = false }: { post: Post; large?: boolean }) {
  return (
    <Link to="/blogs/$slug" params={{ slug: post.slug }} className="group block">
      <div className={`overflow-hidden bg-muted ${large ? "aspect-[16/9]" : "aspect-[4/5]"}`}>
        {post.featured_image ? (
          <img src={post.featured_image} alt={post.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        ) : (
          <div className="grid h-full w-full place-items-center editorial-kicker text-muted-foreground">No image</div>
        )}
      </div>
      <Kicker>{post.category}{post.published_at ? ` · ${formatDate(post.published_at)}` : ""}</Kicker>
      <h3 className={`editorial-serif mt-2 text-foreground ${large ? "text-4xl sm:text-5xl" : "text-2xl"}`}>{post.title}</h3>
      {post.excerpt && <p className="mt-3 max-w-prose text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>}
    </Link>
  );
}

function EditorialHeader() {
  const [open, setOpen] = useState(false);
  return (
    <Shell>
      <header className="border-b border-border bg-background">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
          <Link to="/" className="flex items-center gap-3">
            <img src={siteConfig.logo} alt={siteConfig.name} className="h-8 w-8 object-contain" />
            <span className="editorial-serif text-2xl text-foreground">{siteConfig.name}</span>
          </Link>
          <nav className="hidden gap-8 md:flex" aria-label="Main">
            {siteConfig.navigation.map((l) => (
              <Link key={l.to} to={l.to} className="editorial-kicker text-foreground/70 transition-colors hover:text-foreground">
                {l.label}
              </Link>
            ))}
          </nav>
          <button className="editorial-kicker md:hidden" onClick={() => setOpen(!open)} aria-expanded={open}>
            {open ? "Close" : "Menu"}
          </button>
        </div>
        {open && (
          <nav className="flex flex-col gap-3 border-t border-border px-5 py-4 md:hidden" aria-label="Mobile">
            {siteConfig.navigation.map((l) => (
              <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="editorial-kicker text-foreground">
                {l.label}
              </Link>
            ))}
          </nav>
        )}
      </header>
    </Shell>
  );
}

function EditorialFooter() {
  return (
    <Shell>
      <footer className="border-t border-border bg-background">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <p className="editorial-serif text-3xl text-foreground">{siteConfig.name}</p>
          <p className="mt-3 max-w-md text-sm text-muted-foreground">{siteConfig.description}</p>
          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            {siteConfig.footerNavigation.map((s) => (
              <div key={s.title}>
                <Kicker>{s.title}</Kicker>
                <ul className="mt-3 space-y-2">
                  {s.links.map((l) => (
                    <li key={l.to}>
                      <Link to={l.to} className="text-sm text-foreground/80 hover:text-foreground">{l.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="editorial-kicker mt-12 text-muted-foreground">© {new Date().getFullYear()} {siteConfig.name}</p>
        </div>
      </footer>
    </Shell>
  );
}

function EditorialHome({ data }: { data: HomePageData }) {
  const [featured, ...rest] = data.latestPosts;
  return (
    <Shell>
      <section className="mx-auto max-w-6xl px-5 py-16">
        <Kicker>{siteConfig.tagline}</Kicker>
        <h1 className="editorial-serif mt-4 max-w-4xl text-5xl leading-[1.02] text-foreground sm:text-7xl">
          {siteConfig.description}
        </h1>
      </section>

      {featured && (
        <section className="mx-auto max-w-6xl px-5 pb-16">
          <StoryCard post={featured} large />
        </section>
      )}

      <section className="mx-auto max-w-6xl px-5 pb-20">
        <div className="editorial-rule pt-8">
          <Kicker>Latest</Kicker>
        </div>
        <div className="mt-8 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((p) => <StoryCard key={p.id} post={p} />)}
        </div>
        {!data.loading && data.latestPosts.length === 0 && (
          <p className="py-16 text-center text-muted-foreground">No articles published yet.</p>
        )}
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-24">
        <div className="editorial-rule pt-8">
          <Kicker>Sections</Kicker>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          {data.categories.map((c) => (
            <Link key={c.slug} to="/category/$slug" params={{ slug: c.slug }} className="editorial-kicker border border-border px-4 py-2 text-foreground/80 hover:text-foreground">
              {c.name}
            </Link>
          ))}
        </div>
      </section>
    </Shell>
  );
}

function EditorialBlog({ data }: { data: BlogPageData }) {
  const [input, setInput] = useState(data.query);
  useEffect(() => setInput(data.query), [data.query]);
  return (
    <Shell>
      <section className="mx-auto max-w-6xl px-5 py-16">
        <Kicker>The archive</Kicker>
        <h1 className="editorial-serif mt-3 text-6xl text-foreground">Stories</h1>
        <form
          className="mt-8 flex flex-wrap gap-3"
          onSubmit={(e) => { e.preventDefault(); data.onQueryChange(input.trim()); }}
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            aria-label="Search articles"
            placeholder="Search"
            className="min-w-[16rem] flex-1 border border-border bg-background px-4 py-3 text-sm focus:outline-none"
          />
          <select
            value={data.activeCategory}
            onChange={(e) => data.onCategoryChange(e.target.value)}
            aria-label="Filter by category"
            className="border border-border bg-background px-4 py-3 text-sm"
          >
            <option value="">All sections</option>
            {data.categories.map((c) => <option key={c.slug} value={c.name}>{c.name}</option>)}
          </select>
          {(data.query || data.activeCategory) && (
            <button type="button" onClick={() => { setInput(""); data.onClearFilters(); }} className="editorial-kicker border border-border px-4 py-3">
              Clear
            </button>
          )}
        </form>

        <div className="mt-14 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {data.posts.map((p) => <StoryCard key={p.id} post={p} />)}
        </div>
        {!data.loading && data.posts.length === 0 && <p className="py-16 text-center text-muted-foreground">No results.</p>}
      </section>
    </Shell>
  );
}

function EditorialArticle({ data }: { data: ArticlePageData }) {
  const { post } = data;
  if (data.loading) return <Shell><div className="mx-auto max-w-3xl px-5 py-24 text-muted-foreground">Loading…</div></Shell>;
  if (!post) return <Shell><div className="mx-auto max-w-3xl px-5 py-24 text-center"><h1 className="editorial-serif text-4xl">Not found</h1></div></Shell>;
  const faqs = Array.isArray(post.faqs) ? post.faqs.filter((f) => f?.question) : [];

  return (
    <Shell>
      <article className="mx-auto max-w-3xl px-5 py-16">
        <Kicker>{post.category}{post.published_at ? ` · ${formatDate(post.published_at)}` : ""}</Kicker>
        <h1 className="editorial-serif mt-4 text-5xl leading-[1.05] text-foreground sm:text-6xl">{post.title}</h1>
        {post.excerpt && <p className="mt-6 text-xl leading-relaxed text-muted-foreground">{post.excerpt}</p>}
        {post.author_name && (
          <p className="editorial-kicker mt-8 text-muted-foreground">
            By {post.author_name}{post.author_role ? `, ${post.author_role}` : ""}
          </p>
        )}
      </article>

      {post.featured_image && (
        <figure className="mx-auto max-w-5xl px-5">
          <img src={post.featured_image} alt={post.title} className="aspect-[3/2] w-full object-cover" />
        </figure>
      )}

      <div className="mx-auto max-w-3xl px-5 py-14">
        {data.headings.length > 0 && (
          <nav aria-label="Contents" className="editorial-rule mb-10 pt-6">
            <Kicker>Contents</Kicker>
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
          className="prose-editor editorial-dropcap text-lg leading-[1.75] text-foreground"
          dangerouslySetInnerHTML={{ __html: post.content || "<p>No content available.</p>" }}
        />

        <button onClick={data.onCopyLink} className="editorial-kicker mt-10 border border-border px-4 py-2">Copy link</button>

        {faqs.length > 0 && (
          <section className="mt-14">
            <h2 className="editorial-serif text-3xl text-foreground">FAQs</h2>
            <div className="mt-6"><FaqAccordion faqs={faqs} /></div>
          </section>
        )}
      </div>

      {data.relatedPosts.length > 0 && (
        <section className="mx-auto max-w-6xl px-5 pb-24">
          <div className="editorial-rule pt-8"><Kicker>More stories</Kicker></div>
          <div className="mt-8 grid gap-x-10 gap-y-14 sm:grid-cols-3">
            {data.relatedPosts.map((p) => <StoryCard key={p.id} post={p} />)}
          </div>
        </section>
      )}
    </Shell>
  );
}

function EditorialCategory({ data }: { data: CategoryPageData }) {
  return (
    <Shell>
      <section className="mx-auto max-w-6xl px-5 py-16">
        <Kicker>Section</Kicker>
        <h1 className="editorial-serif mt-3 text-6xl text-foreground">{data.category?.name ?? (data.loading ? "…" : "Not found")}</h1>
        <div className="mt-14 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {data.posts.map((p) => <StoryCard key={p.id} post={p} />)}
        </div>
      </section>
    </Shell>
  );
}

function EditorialAuthor({ data }: { data: AuthorPageData }) {
  return (
    <Shell>
      <section className="mx-auto max-w-6xl px-5 py-16">
        <Kicker>Author</Kicker>
        <h1 className="editorial-serif mt-3 text-6xl text-foreground">{data.author?.name ?? (data.loading ? "…" : "Not found")}</h1>
        {data.author?.role && <p className="mt-2 text-muted-foreground">{data.author.role}</p>}
        <div className="mt-14 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {data.posts.map((p) => <StoryCard key={p.id} post={p} />)}
        </div>
      </section>
    </Shell>
  );
}

function EditorialSearch({ data }: { data: SearchPageData }) {
  const [input, setInput] = useState(data.query);
  useEffect(() => setInput(data.query), [data.query]);
  return (
    <Shell>
      <section className="mx-auto max-w-6xl px-5 py-16">
        <Kicker>Search</Kicker>
        <form onSubmit={(e) => { e.preventDefault(); data.onQueryChange(input.trim()); }} className="mt-4">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            aria-label="Search articles"
            placeholder="Search stories"
            className="editorial-serif w-full border-b border-border bg-transparent pb-3 text-4xl text-foreground focus:outline-none"
          />
        </form>
        <div className="mt-14 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {data.results.map((p) => <StoryCard key={p.id} post={p} />)}
        </div>
        {!data.loading && data.query && data.results.length === 0 && (
          <p className="py-16 text-center text-muted-foreground">No results.</p>
        )}
      </section>
    </Shell>
  );
}

export const editorialTemplate: BlogTemplate = {
  id: "editorial",
  name: "Editorial",
  description: "Magazine layout with serif display type, generous whitespace and strong photography.",
  Header: EditorialHeader,
  Footer: EditorialFooter,
  Home: EditorialHome,
  Blog: EditorialBlog,
  Article: EditorialArticle,
  Category: EditorialCategory,
  Author: EditorialAuthor,
  Search: EditorialSearch,
};

export default editorialTemplate;
