/**
 * Shared article layout used by the "pro" theme family.
 * Presentation only — no data fetching, no auth, no routing logic.
 */
import { FaqAccordion } from "@/components/FaqAccordion";
import { formatDate } from "@/lib/utils";
import { Link } from "@tanstack/react-router";
import type { ArticlePageData } from "@/core/contracts";
import "./styles.css";

export type ProLayout = "cover" | "split" | "centered" | "sidebar";

export function makeProArticle(variant: string, layout: ProLayout) {
  return function ProArticle({ data }: { data: ArticlePageData }) {
    const { post, relatedPosts, headings, loading } = data;
    const root = `tpl-pro tpl-${variant} pro-layout-${layout}`;

    if (loading) {
      return (
        <div className={`${root} min-h-screen px-5 py-32 text-center text-sm opacity-60`}>
          Loading…
        </div>
      );
    }
    if (!post) {
      return (
        <div className={`${root} min-h-screen px-5 py-32 text-center`}>Article not found.</div>
      );
    }

    const faqs = Array.isArray(post.faqs) ? post.faqs.filter((f) => f?.question) : [];
    const meta = [post.category, post.published_at ? formatDate(post.published_at) : null]
      .filter(Boolean)
      .join(" · ");

    return (
      <div className={root}>
        <header className="pro-hero">
          {layout === "cover" && post.featured_image && (
            <img src={post.featured_image} alt={post.title} className="pro-hero-bg" />
          )}
          <div className="pro-hero-inner">
            <p className="pro-kicker">{meta}</p>
            <h1 className="pro-title">{post.title}</h1>
            {post.excerpt && <p className="pro-lede">{post.excerpt}</p>}
            {post.author_name && (
              <div className="pro-byline">
                {post.author_avatar && (
                  <img src={post.author_avatar} alt={post.author_name} className="pro-avatar" />
                )}
                <span>
                  {post.author_name}
                  {post.author_role ? <em className="pro-role"> — {post.author_role}</em> : null}
                </span>
              </div>
            )}
          </div>
          {layout === "split" && post.featured_image && (
            <div className="pro-hero-media">
              <img src={post.featured_image} alt={post.title} />
            </div>
          )}
        </header>

        {(layout === "centered" || layout === "sidebar") && post.featured_image && (
          <figure className="pro-figure">
            <img src={post.featured_image} alt={post.title} />
          </figure>
        )}

        <div className="pro-body">
          {layout === "sidebar" && (
            <aside className="pro-rail">
              <div className="pro-rail-inner">
                {headings.length > 0 && (
                  <nav>
                    <p className="pro-kicker">Contents</p>
                    <ul className="pro-toc">
                      {headings.map((h) => (
                        <li key={h.id} style={{ paddingLeft: `${(h.level - 2) * 0.7}rem` }}>
                          <a
                            href={`#${h.id}`}
                            onClick={(e) => {
                              e.preventDefault();
                              data.onJumpToHeading(h.id);
                            }}
                          >
                            {h.text}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>
                )}
                <button type="button" onClick={data.onCopyLink} className="pro-btn">
                  Copy link
                </button>
              </div>
            </aside>
          )}

          <div className="pro-main">
            {layout !== "sidebar" && headings.length > 0 && (
              <nav className="pro-toc-inline">
                <p className="pro-kicker">Contents</p>
                <ul className="pro-toc">
                  {headings.map((h) => (
                    <li key={h.id} style={{ paddingLeft: `${(h.level - 2) * 0.7}rem` }}>
                      <a
                        href={`#${h.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          data.onJumpToHeading(h.id);
                        }}
                      >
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
              className="prose-editor pro-prose"
              dangerouslySetInnerHTML={{ __html: post.content || "<p>No content available.</p>" }}
            />

            {(post.tags ?? []).length > 0 && (
              <div className="pro-tags">
                {(post.tags ?? []).map((t) => (
                  <span key={t} className="pro-tag">
                    {t}
                  </span>
                ))}
              </div>
            )}

            {faqs.length > 0 && (
              <section className="pro-section">
                <h2 className="pro-h2">Frequently asked</h2>
                <FaqAccordion faqs={faqs} />
              </section>
            )}

            {relatedPosts.length > 0 && (
              <section className="pro-section">
                <h2 className="pro-h2">Keep reading</h2>
                <ul className="pro-related">
                  {relatedPosts.map((b) => (
                    <li key={b.id}>
                      <Link to="/blogs/$slug" params={{ slug: b.slug }}>
                        <span>{b.title}</span>
                        <span aria-hidden>→</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>
      </div>
    );
  };
}
