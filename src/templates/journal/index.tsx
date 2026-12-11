/**
 * JOURNAL TEMPLATE — quiet, paper-like serif reading design.
 * Presentation only. Reuses the default template for non-article pages.
 */
import { FaqAccordion } from "@/components/FaqAccordion";
import { formatDate } from "@/lib/utils";
import { Link } from "@tanstack/react-router";
import defaultTemplate from "@/templates/default";
import type { ArticlePageData, BlogTemplate } from "@/core/contracts";
import "./styles.css";

function JournalArticle({ data }: { data: ArticlePageData }) {
  const { post, relatedPosts, headings, loading } = data;

  if (loading) {
    return <div className="tpl-journal px-5 py-32 text-center text-sm opacity-60">Loading…</div>;
  }
  if (!post) {
    return <div className="tpl-journal px-5 py-32 text-center">Article not found.</div>;
  }

  const faqs = Array.isArray(post.faqs) ? post.faqs.filter((f) => f?.question) : [];

  return (
    <div className="tpl-journal">
      <article className="mx-auto max-w-2xl px-5 pb-24 pt-28 sm:pt-36">
        <p className="journal-meta">
          {post.category}
          {post.published_at ? ` · ${formatDate(post.published_at)}` : ""}
        </p>
        <h1 className="journal-title">{post.title}</h1>
        {post.excerpt && <p className="journal-standfirst">{post.excerpt}</p>}
        <div className="journal-rule" />

        {post.featured_image && (
          <figure className="my-10">
            <img src={post.featured_image} alt={post.title} className="w-full" />
            <figcaption className="journal-caption">{post.title}</figcaption>
          </figure>
        )}

        {headings.length > 0 && (
          <nav className="journal-contents">
            {headings.map((h) => (
              <a
                key={h.id}
                href={`#${h.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  data.onJumpToHeading(h.id);
                }}
              >
                {h.text}
              </a>
            ))}
          </nav>
        )}

        <div
          ref={data.contentRef}
          onClickCapture={data.onContentClick}
          className="prose-editor journal-prose journal-dropcap"
          dangerouslySetInnerHTML={{ __html: post.content || "<p>No content available.</p>" }}
        />

        <div className="journal-rule" />
        <div className="flex flex-wrap items-center gap-3">
          {post.author_name && <span className="journal-meta">Written by {post.author_name}</span>}
          <button onClick={data.onCopyLink} className="journal-link ml-auto">
            Copy link
          </button>
        </div>

        {faqs.length > 0 && (
          <section className="mt-14">
            <h2 className="journal-h2">Questions &amp; answers</h2>
            <div className="mt-5">
              <FaqAccordion faqs={faqs} />
            </div>
          </section>
        )}

        {relatedPosts.length > 0 && (
          <section className="mt-14">
            <h2 className="journal-h2">More from the journal</h2>
            <ul className="mt-4 space-y-3">
              {relatedPosts.map((b) => (
                <li key={b.id}>
                  <Link to="/blogs/$slug" params={{ slug: b.slug }} className="journal-link">
                    {b.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>
    </div>
  );
}

export const journalTemplate: BlogTemplate = {
  ...defaultTemplate,
  id: "journal",
  name: "Journal",
  description:
    "Narrow serif column on warm paper — drop cap, hairline rules, quiet minimal furniture.",
  Article: JournalArticle,
};

export default journalTemplate;
