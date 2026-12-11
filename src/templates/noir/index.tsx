/**
 * NOIR TEMPLATE — dark, cinematic article design.
 * Presentation only. Reuses the default template for non-article pages.
 */
import { FaqAccordion } from "@/components/FaqAccordion";
import { formatDate } from "@/lib/utils";
import { Link } from "@tanstack/react-router";
import defaultTemplate from "@/templates/default";
import type { ArticlePageData, BlogTemplate } from "@/core/contracts";
import "./styles.css";

function NoirArticle({ data }: { data: ArticlePageData }) {
  const { post, relatedPosts, headings, loading } = data;

  if (loading) {
    return (
      <div className="tpl-noir min-h-screen px-5 py-32 text-center text-sm opacity-60">
        Loading…
      </div>
    );
  }
  if (!post) {
    return <div className="tpl-noir min-h-screen px-5 py-32 text-center">Article not found.</div>;
  }

  const faqs = Array.isArray(post.faqs) ? post.faqs.filter((f) => f?.question) : [];

  return (
    <div className="tpl-noir">
      <section className="noir-hero">
        {post.featured_image && (
          <img src={post.featured_image} alt={post.title} className="noir-hero-img" />
        )}
        <div className="noir-hero-inner">
          <p className="noir-kicker">
            {post.category}
            {post.published_at ? ` — ${formatDate(post.published_at)}` : ""}
          </p>
          <h1 className="noir-title">{post.title}</h1>
          {post.excerpt && <p className="noir-lede">{post.excerpt}</p>}
          {post.author_name && <p className="noir-byline">Words by {post.author_name}</p>}
        </div>
      </section>

      <div className="noir-body-wrap">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-10 lg:grid-cols-[220px_minmax(0,1fr)]">
          <aside className="hidden lg:block">
            <div className="sticky top-24 space-y-6">
              {headings.length > 0 && (
                <nav>
                  <p className="noir-kicker">Index</p>
                  <ul className="mt-3 space-y-2">
                    {headings.map((h) => (
                      <li key={h.id} style={{ paddingLeft: `${(h.level - 2) * 0.7}rem` }}>
                        <a
                          href={`#${h.id}`}
                          onClick={(e) => {
                            e.preventDefault();
                            data.onJumpToHeading(h.id);
                          }}
                          className="noir-toc-link"
                        >
                          {h.text}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              )}
              <button onClick={data.onCopyLink} className="noir-btn">
                Copy link
              </button>
            </div>
          </aside>

          <div>
            <div
              ref={data.contentRef}
              onClickCapture={data.onContentClick}
              className="prose-editor noir-prose"
              dangerouslySetInnerHTML={{ __html: post.content || "<p>No content available.</p>" }}
            />
            {(post.tags ?? []).length > 0 && (
              <div className="mt-10 flex flex-wrap gap-2">
                {(post.tags ?? []).map((t) => (
                  <span key={t} className="noir-tag">
                    {t}
                  </span>
                ))}
              </div>
            )}

            {faqs.length > 0 && (
              <section className="mt-16">
                <p className="noir-kicker">Questions</p>
                <div className="mt-5">
                  <FaqAccordion faqs={faqs} />
                </div>
              </section>
            )}

            {relatedPosts.length > 0 && (
              <section className="mt-16 border-t border-white/10 pt-10">
                <p className="noir-kicker">Next</p>
                <ul className="mt-5 divide-y divide-white/10">
                  {relatedPosts.map((b) => (
                    <li key={b.id}>
                      <Link to="/blogs/$slug" params={{ slug: b.slug }} className="noir-next">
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
    </div>
  );
}

export const noirTemplate: BlogTemplate = {
  ...defaultTemplate,
  id: "noir",
  name: "Noir",
  description:
    "Dark cinematic cover, sticky index rail and high-contrast typography for long reads.",
  Article: NoirArticle,
};

export default noirTemplate;
