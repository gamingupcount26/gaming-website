import { BlogCard } from "@/components/BlogCard";
import { FaqAccordion } from "@/components/FaqAccordion";
import { formatDate } from "@/lib/utils";
import type { ArticlePageData } from "@/core/contracts";

export function DefaultArticle({ data }: { data: ArticlePageData }) {
  const { post, relatedPosts, headings, loading } = data;

  if (loading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 pt-32">
        <div className="animate-pulse space-y-6">
          <div className="h-8 w-3/4 rounded bg-muted" />
          <div className="aspect-[21/9] rounded-2xl bg-muted" />
          <div className="space-y-3">
            <div className="h-4 w-full rounded bg-muted" />
            <div className="h-4 w-5/6 rounded bg-muted" />
            <div className="h-4 w-4/6 rounded bg-muted" />
          </div>
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 pt-40 text-center">
        <h1 className="text-2xl font-bold text-foreground">Blog not found</h1>
        <p className="mt-2 text-muted-foreground">This blog post doesn't exist or has been removed.</p>
      </div>
    );
  }

  const faqs = Array.isArray(post.faqs) ? post.faqs.filter((f) => f?.question) : [];

  return (
    <>
      <div className="pt-32 pb-10 sm:pt-40">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-10">
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
            {post.category}
            {post.published_at ? ` · ${formatDate(post.published_at)}` : ""}
          </p>
          <h1 className="mt-5 text-4xl font-semibold leading-[1.02] tracking-[-0.035em] text-foreground sm:text-6xl">
            {post.title}
          </h1>
          {post.excerpt && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">{post.excerpt}</p>}
          {post.author_name && (
            <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-border bg-background py-2 pl-2 pr-5">
              {post.author_avatar ? (
                <img src={post.author_avatar} alt={post.author_name} className="h-11 w-11 rounded-full object-cover" />
              ) : (
                <span className="grid h-11 w-11 place-items-center rounded-full bg-muted text-sm font-semibold text-muted-foreground">
                  {post.author_name.slice(0, 1).toUpperCase()}
                </span>
              )}
              <span className="leading-tight">
                <span className="block text-sm font-semibold text-foreground">{post.author_name}</span>
                {post.author_role && <span className="block text-xs text-muted-foreground">{post.author_role}</span>}
              </span>
            </div>
          )}
        </div>
      </div>

      {post.featured_image && (
        <div className="">
          <div className="mx-auto max-w-4xl overflow-hidden rounded-2xl bg-muted">
            <img src={post.featured_image} alt={post.title} className="aspect-[3/2] w-full object-cover" />
          </div>
        </div>
      )}

      <div className="mx-auto max-w-5xl px-5 py-16 sm:px-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div
              ref={data.contentRef}
              className="prose-editor leading-relaxed text-foreground"
              onClickCapture={data.onContentClick}
              dangerouslySetInnerHTML={{ __html: post.content || "<p>No content available.</p>" }}
            />

            {post.tags && post.tags.length > 0 && (
              <div className="mt-8 flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-6 lg:sticky lg:top-32 lg:self-start">
            <div className="border-t border-border pt-5">
              <h2 className="mb-4 text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground">Share</h2>
              <button
                onClick={data.onCopyLink}
                className="rounded-full border border-border px-4 py-2 text-xs font-medium text-foreground transition-colors hover:bg-muted"
              >
                Copy link
              </button>
            </div>

            {headings.length > 0 && (
              <div className="border-t border-border pt-5">
                <h2 className="mb-4 text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground">Contents</h2>
                <nav className="space-y-2">
                  {headings.map((h) => (
                    <a
                      key={h.id}
                      href={`#${h.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        data.onJumpToHeading(h.id);
                      }}
                      className="block text-sm text-muted-foreground transition-colors hover:text-foreground"
                      style={{ paddingLeft: `${(h.level - 2) * 0.75}rem` }}
                    >
                      {h.text}
                    </a>
                  ))}
                </nav>
              </div>
            )}
          </div>
        </div>
      </div>

      {faqs.length > 0 && (
        <section className="border-t border-border px-5 py-16 sm:px-10">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-foreground">FAQs</h2>
            <div className="mt-8">
              <FaqAccordion faqs={faqs} />
            </div>
          </div>
        </section>
      )}

      {relatedPosts.length > 0 && (
        <section className="border-t border-border px-5 py-16 sm:px-10">
          <div className="mx-auto max-w-[1280px]">
            <h2 className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground">You might also like</h2>
            <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {relatedPosts.map((b) => (
                <BlogCard key={b.id} blog={b as any} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

export default DefaultArticle;
