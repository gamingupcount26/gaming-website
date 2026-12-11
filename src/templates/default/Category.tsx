import { Link } from "@tanstack/react-router";
import { BlogCard } from "@/components/BlogCard";
import type { CategoryPageData } from "@/core/contracts";

export function DefaultCategory({ data }: { data: CategoryPageData }) {
  return (
    <>
      <div className="border-b border-border pt-32 pb-14 sm:pt-40">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-charcoal-light">Category</p>
          <h1 className="mt-5 text-5xl font-semibold uppercase leading-[0.9] tracking-[-0.04em] text-ink sm:text-[7vw]">
            {data.category?.name ?? (data.loading ? "…" : "Not found")}
          </h1>
          <div className="mt-8 flex flex-wrap gap-2">
            {data.categories.map((c) => (
              <Link
                key={c.slug}
                to="/category/$slug"
                params={{ slug: c.slug }}
                className={`rounded-full border px-4 py-2 text-[11px] uppercase tracking-[0.14em] transition-colors ${
                  c.slug === data.category?.slug ? "border-ink bg-ink text-background" : "border-border text-charcoal-light hover:text-ink"
                }`}
              >
                {c.name} ({c.count})
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1280px] px-5 py-12 sm:px-8 lg:px-10">
        {data.loading ? (
          <p className="text-charcoal-light">Loading…</p>
        ) : data.posts.length === 0 ? (
          <p className="py-16 text-center text-charcoal-light">No articles in this category yet.</p>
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

export default DefaultCategory;
