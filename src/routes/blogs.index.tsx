import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { useBlogPageData } from "@/core/hooks";
import { siteConfig } from "@/config/site";
import { useTemplate } from "@/core/useTemplate";

const searchSchema = z.object({
  q: z.string().default("").catch(""),
  category: z.string().default("").catch(""),
  categories: z.array(z.string()).optional(),
  platforms: z.array(z.string()).optional(),
  sort: z.string().optional(),
  page: z.number().optional(),
});

export const Route = createFileRoute("/blogs/")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "News — GamersPinas" },
      {
        name: "description",
        content: "Gaming news, reviews, features, and guides for the Filipino community.",
      },
      { property: "og:title", content: "News — GamersPinas" },
      {
        property: "og:description",
        content: "The latest stories from the Filipino gaming community.",
      },
      { property: "og:url", content: "/blogs" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/blogs" }],
  }),
  component: BlogsPage,
});

function BlogsPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();

  const data = useBlogPageData({
    query: siteConfig.template === "gamerspinas" ? "" : search.q,
    category: siteConfig.template === "gamerspinas" ? "" : search.category,
    onQueryChange: (q) => navigate({ to: ".", search: (prev) => ({ ...prev, q }) }),
    onCategoryChange: (category) =>
      navigate({ to: ".", search: (prev) => ({ ...prev, category }) }),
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
