import { useEffect, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { BlogCard } from "@/components/BlogCard";
import { BUSINESS_CATEGORIES } from "@/lib/utils";
import type { BlogPageData } from "@/core/contracts";

export function DefaultBlog({ data }: { data: BlogPageData }) {
  const [queryInput, setQueryInput] = useState(data.query);
  useEffect(() => setQueryInput(data.query), [data.query]);

  const hasFilters = !!(data.query || data.activeCategory);

  return (
    <>
      <div className="border-b border-border pt-32 pb-14 sm:pt-40">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-charcoal-light">The archive</p>
          <h1 className="mt-5 text-6xl font-semibold uppercase leading-[0.9] tracking-[-0.04em] text-ink sm:text-[9vw]">Blog</h1>
          <p className="mt-6 max-w-lg text-charcoal-light">
            Short, practical business writing — operations, finance, growth and tools.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-[1280px] px-5 py-12 sm:px-8 lg:px-10">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            data.onQueryChange(queryInput.trim());
          }}
          className="mb-8 flex flex-col gap-3 lg:flex-row"
        >
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal-light" />
            <input
              type="text"
              value={queryInput}
              onChange={(e) => setQueryInput(e.target.value)}
              placeholder="Search articles, topics, tags…"
              aria-label="Search articles"
              className="w-full rounded-full border border-border bg-background py-3 pl-10 pr-4 text-sm focus:border-ink focus:outline-none"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <select
              value={data.activeCategory}
              onChange={(e) => data.onCategoryChange(e.target.value)}
              aria-label="Filter by category"
              className="rounded-full border border-border bg-background px-4 py-3 text-sm text-ink focus:border-ink focus:outline-none"
            >
              <option value="">All Categories</option>
              {BUSINESS_CATEGORIES.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
            {hasFilters && (
              <button
                type="button"
                onClick={() => {
                  setQueryInput("");
                  data.onClearFilters();
                }}
                className="inline-flex items-center gap-1 rounded-full border border-border bg-background px-4 py-3 text-sm font-medium text-charcoal-light hover:text-ink"
              >
                <X className="h-4 w-4" /> Clear
              </button>
            )}
          </div>
        </form>

        {data.loading ? (
          <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="aspect-[4/3] bg-muted" />
                <div className="space-y-3 pt-4">
                  <div className="h-4 w-20 rounded bg-muted" />
                  <div className="h-5 w-full rounded bg-muted" />
                  <div className="h-4 w-3/4 rounded bg-muted" />
                </div>
              </div>
            ))}
          </div>
        ) : data.posts.length === 0 ? (
          <div className="py-20 text-center">
            <SlidersHorizontal className="mx-auto h-12 w-12 text-charcoal-light/50" />
            <h2 className="mt-4 text-lg font-semibold text-ink">No results found</h2>
            <p className="mt-2 text-charcoal-light">Try adjusting your filters or search query.</p>
            {hasFilters && (
              <button
                onClick={() => {
                  setQueryInput("");
                  data.onClearFilters();
                }}
                className="mt-4 inline-flex items-center gap-1 rounded-full bg-ink px-6 py-2.5 text-sm font-medium text-background"
              >
                Clear filters
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {data.posts.map((blog) => (
              <BlogCard key={blog.id} blog={blog as any} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default DefaultBlog;
