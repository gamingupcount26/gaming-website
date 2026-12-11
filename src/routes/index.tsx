import { createFileRoute } from "@tanstack/react-router";
import { useHomePageData } from "@/core/hooks";
import { useTemplate } from "@/core/useTemplate";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { category?: string } => ({ category: typeof search["category"] === "string" ? search["category"] : undefined }),
  head: () => ({
    meta: [
      { title: "GamersPinas | The Philippines’ Home for Gaming News" },
      {
        name: "description",
        content:
          "The latest in games, esports, releases, updates, and the Filipino gaming scene.",
      },
      { property: "og:title", content: "GamersPinas | The Philippines’ Home for Gaming News" },
      {
        property: "og:description",
        content:
          "The Philippines’ home for gaming news, features, reviews, and guides.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

function HomePage() {
  const data = useHomePageData();
  const { Header, Footer, Home } = useTemplate();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Home data={data} />
      </main>
      <Footer />
    </div>
  );
}
