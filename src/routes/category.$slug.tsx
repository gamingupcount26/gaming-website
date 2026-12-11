import { createFileRoute } from "@tanstack/react-router";
import { useCategoryPageData } from "@/core/hooks";
import { useTemplate } from "@/core/useTemplate";
import { siteConfig } from "@/config/site";

export const Route = createFileRoute("/category/$slug")({
  head: ({ params }) => ({
    meta: [
      { title: `${params.slug} articles — ${siteConfig.name}` },
      { name: "description", content: `Articles filed under ${params.slug} on ${siteConfig.name}.` },
      { property: "og:title", content: `${params.slug} articles — ${siteConfig.name}` },
      { property: "og:description", content: `Articles filed under ${params.slug} on ${siteConfig.name}.` },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `/category/${params.slug}` }],
  }),
  component: CategoryPage,
});

function CategoryPage() {
  const { slug } = Route.useParams();
  const data = useCategoryPageData(slug);
  const { Header, Footer, Category } = useTemplate();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Category data={data} />
      </main>
      <Footer />
    </div>
  );
}
