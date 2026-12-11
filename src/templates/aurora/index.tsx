/**
 * AURORA TEMPLATE — vivid, gradient-led article design.
 * Presentation only. Reuses the default template for non-article pages.
 */
import { FaqAccordion } from "@/components/FaqAccordion";
import { BlogCard } from "@/components/BlogCard";
import { formatDate } from "@/lib/utils";
import defaultTemplate from "@/templates/default";
import type { ArticlePageData, BlogTemplate } from "@/core/contracts";
import "./styles.css";

function AuroraArticle({ data }: { data: ArticlePageData }) {
  const { post, relatedPosts, headings, loading } = data;

  if (loading) {
    return (
      <div className="mx-auto max-w-3xl animate-pulse space-y-6 px-5 py-24">
        <div className="h-10 w-3/4 rounded-full bg-muted" />
        <div className="aspect-[16/9] rounded-3xl bg-muted" />
      </div>
    );
  }
  if (!post) {
    return <div className="px-5 py-32 text-center text-muted-foreground">Article not found.</div>;
  }

  const faqs = Array.isArray(post.faqs) ? post.faqs.filter((f) => f?.question) : [];

  return (
    <div className="tpl-aurora">
      <header className="aurora-hero px-5 pb-16 pt-28 sm:px-10 sm:pt-36">
        <div className="mx-auto max-w-3xl text-center">
          <span className="aurora-chip">{post.category}</span>
          <h1 className="aurora-title mt-6 text-4xl sm:text-6xl">{post.title}</h1>
          {post.excerpt && (
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">{post.excerpt}</p>
          )}
          <div className="mt-8 flex items-center justify-center gap-3 text-sm text-muted-foreground">
            {post.author_avatar && (
              <img
                src={post.author_avatar}
                alt={post.author_name ?? ""}
                className="h-9 w-9 rounded-full object-cover ring-2 ring-white/60"
              />
            )}
            <span>{post.author_name || "Editorial team"}</span>
            {post.published_at && <span aria-hidden>•</span>}
            {post.published_at && <span>{formatDate(post.published_at)}</span>}
          </div>
        </div>
        {post.featured_image && (
          <div className="mx-auto mt-12 max-w-5xl">
            <img
              src={post.featured_image}
              alt={post.title}
              className="aurora-frame aspect-[16/9] w-full object-cover"
            />
          </div>
        )}
      </header>

      <div className="mx-auto max-w-3xl px-5 pb-20 sm:px-10">
        {headings.length > 0 && (
          <nav className="aurora-toc mb-10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              In this article
            </p>
            <ul className="mt-3 space-y-1.5">
              {headings.map((h) => (
                <li key={h.id} style={{ paddingLeft: `${(h.level - 2) * 0.75}rem` }}>
                  <a
                    href={`#${h.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      data.onJumpToHeading(h.id);
                    }}
                    className="text-sm text-foreground/80 hover:text-foreground"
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
          className="prose-editor aurora-body text-[1.05rem] leading-[1.85] text-foreground"
          dangerouslySetInnerHTML={{ __html: post.content || "<p>No content available.</p>" }}
        />

        <div className="mt-10 flex flex-wrap items-center gap-2">
          {(post.tags ?? []).map((t) => (
            <span key={t} className="aurora-chip-soft">
              #{t}
            </span>
          ))}
          <button onClick={data.onCopyLink} className="aurora-chip-soft ml-auto">
            Copy link
          </button>
        </div>

        {faqs.length > 0 && (
          <section className="mt-16">
            <h2 className="aurora-title text-3xl">FAQs</h2>
            <div className="mt-6">
              <FaqAccordion faqs={faqs} />
            </div>
          </section>
        )}
      </div>

      {relatedPosts.length > 0 && (
        <section className="aurora-related px-5 py-16 sm:px-10">
          <div className="mx-auto max-w-6xl">
            <h2 className="aurora-title text-2xl">Keep reading</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedPosts.map((b) => (
                <BlogCard key={b.id} blog={b as any} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

export const auroraTemplate: BlogTemplate = {
  ...defaultTemplate,
  id: "aurora",
  name: "Aurora",
  description:
    "Centered, gradient-washed hero with a wide reading column and soft rounded framing.",
  Article: AuroraArticle,
};

export default auroraTemplate;
