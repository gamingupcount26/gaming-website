import { BlogCard } from "@/components/BlogCard";
import type { AuthorPageData } from "@/core/contracts";

export function DefaultAuthor({ data }: { data: AuthorPageData }) {
  const { author } = data;
  return (
    <>
      <div className="border-b border-border px-5 pt-32 pb-14 sm:px-10 sm:pt-40">
        <div className="mx-auto flex max-w-[1280px] items-center gap-5 px-5 sm:px-8 lg:px-10">
          {author?.avatar ? (
            <img src={author.avatar} alt={author.name} className="h-20 w-20 rounded-full object-cover" />
          ) : (
            <span className="grid h-20 w-20 place-items-center rounded-full bg-muted text-xl font-semibold text-muted-foreground">
              {(author?.name ?? "?").slice(0, 1).toUpperCase()}
            </span>
          )}
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-charcoal-light">Author</p>
            <h1 className="mt-2 text-4xl font-semibold tracking-[-0.03em] text-ink sm:text-5xl">
              {author?.name ?? (data.loading ? "…" : "Not found")}
            </h1>
            {author?.role && <p className="mt-1 text-sm text-charcoal-light">{author.role}</p>}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1280px] px-5 py-12 sm:px-8 lg:px-10">
        {data.loading ? (
          <p className="text-charcoal-light">Loading…</p>
        ) : data.posts.length === 0 ? (
          <p className="py-16 text-center text-charcoal-light">No articles by this author yet.</p>
        ) : (
          <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {data.posts.map((p) => (
              <BlogCard key={p.id} blog={p as any} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default DefaultAuthor;
