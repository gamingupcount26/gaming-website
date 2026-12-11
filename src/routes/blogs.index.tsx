import { createFileRoute } from "@tanstack/react-router";
import { zodValidator, fallback } from "@tanstack/zod-adapter";
import { z } from "zod";
import { useBlogPageData } from "@/core/hooks";
import { useTemplate } from "@/core/useTemplate";

const searchSchema = z.object({
  q: fallback(z.string(), "").default(""),
  category: fallback(z.string(), "").default(""),
});

export const Route = createFileRoute("/blogs/")({
  validateSearch: zodValidator(searchSchema),
  head: () => ({
    meta: [
      { title: "Blog — Upcount Online" },
      { name: "description", content: "Short, practical business articles on operations, finance, growth, and the tools that support them." },
      { property: "og:title", content: "Blog — Upcount Online" },
      { property: "og:description", content: "Short, practical business articles on operations, finance, growth, and tools." },
      { property: "og:url", content: "/blogs" },
    ],
    links: [{ rel: "canonical", href: "/blogs" }],
  }),
  component: BlogsPage,
});

function BlogsPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();

  const data = useBlogPageData({
    query: search.q,
    category: search.category,
    onQueryChange: (q) => navigate({ to: ".", search: (prev) => ({ ...prev, q }) }),
    onCategoryChange: (category) => navigate({ to: ".", search: (prev) => ({ ...prev, category }) }),
    onClearFilters: () => navigate({ to: ".", search: { q: "", category: "" } }),
  });

  const { Header, Footer, Blog } = useTemplate();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Blog data={data} />
      </main>
      <Footer />
    </div>
  );
}
