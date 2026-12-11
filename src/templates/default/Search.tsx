import { useEffect, useState } from "react";
import { Search as SearchIcon } from "lucide-react";
import { BlogCard } from "@/components/BlogCard";
import type { SearchPageData } from "@/core/contracts";

export function DefaultSearch({ data }: { data: SearchPageData }) {
  const [input, setInput] = useState(data.query);
  useEffect(() => setInput(data.query), [data.query]);

  return (
    <>
      <div className="border-b border-border pt-32 pb-14 sm:pt-40">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-charcoal-light">Search</p>
          <h1 className="mt-5 text-5xl font-semibold uppercase leading-[0.9] tracking-[-0.04em] text-ink sm:text-[7vw]">Find an article</h1>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              data.onQueryChange(input.trim());
            }}
            className="relative mt-8 max-w-xl"
          >
            <SearchIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal-light" />
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              aria-label="Search articles"
              placeholder="Search articles…"
              className="w-full rounded-full border border-border bg-background py-3 pl-10 pr-4 text-sm focus:border-ink focus:outline-none"
            />
          </form>
        </div>
      </div>

      <div className="mx-auto max-w-[1280px] px-5 py-12 sm:px-8 lg:px-10">
        {data.loading ? (
          <p className="text-charcoal-light">Searching…</p>
        ) : !data.query ? (
          <p className="py-16 text-center text-charcoal-light">Type something to search the archive.</p>
        ) : data.results.length === 0 ? (
          <p className="py-16 text-center text-charcoal-light">No results for “{data.query}”.</p>
        ) : (
          <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {data.results.map((p) => (
              <BlogCard key={p.id} blog={p as any} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default DefaultSearch;
