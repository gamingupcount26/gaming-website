import { createFileRoute } from "@tanstack/react-router";
import { useAuthorPageData } from "@/core/hooks";
import { useTemplate } from "@/core/useTemplate";
import { siteConfig } from "@/config/site";

export const Route = createFileRoute("/author/$slug")({
  head: ({ params }) => ({
    meta: [
      { title: `Articles by ${params.slug} — ${siteConfig.name}` },
      { name: "description", content: `Every article written by ${params.slug} on ${siteConfig.name}.` },
      { property: "og:title", content: `Articles by ${params.slug} — ${siteConfig.name}` },
      { property: "og:description", content: `Every article written by ${params.slug} on ${siteConfig.name}.` },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `/author/${params.slug}` }],
  }),
  component: AuthorPage,
});

function AuthorPage() {
  const { slug } = Route.useParams();
  const data = useAuthorPageData(slug);
  const { Header, Footer, Author } = useTemplate();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Author data={data} />
      </main>
      <Footer />
    </div>
  );
}
