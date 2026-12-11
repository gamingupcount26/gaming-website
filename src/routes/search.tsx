import { createFileRoute } from "@tanstack/react-router";
import { zodValidator, fallback } from "@tanstack/zod-adapter";
import { z } from "zod";
import { useSearchPageData } from "@/core/hooks";
import { useTemplate } from "@/core/useTemplate";
import { siteConfig } from "@/config/site";

const searchSchema = z.object({ q: fallback(z.string(), "").default("") });

export const Route = createFileRoute("/search")({
  validateSearch: zodValidator(searchSchema),
  head: () => ({
    meta: [
      { title: `Search — ${siteConfig.name}` },
      { name: "description", content: `Search every article published on ${siteConfig.name}.` },
      { property: "og:title", content: `Search — ${siteConfig.name}` },
      { property: "og:description", content: `Search every article published on ${siteConfig.name}.` },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/search" }],
  }),
  component: SearchPage,
});

function SearchPage() {
  const { q } = Route.useSearch();
  const navigate = Route.useNavigate();
  const data = useSearchPageData({
    query: q,
    onQueryChange: (value) => navigate({ to: ".", search: (prev) => ({ ...prev, q: value }) }),
  });
  const { Header, Footer, Search } = useTemplate();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Search data={data} />
      </main>
      <Footer />
    </div>
  );
}
