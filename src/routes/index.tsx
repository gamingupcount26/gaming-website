import { createFileRoute } from "@tanstack/react-router";
import { useHomePageData } from "@/core/hooks";
import { useTemplate } from "@/core/useTemplate";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Upcount Online | Digital Ops Partner" },
      {
        name: "description",
        content:
          "Upcount Online is a business blog. Plain-language notes on operations, finance, and growth for people running small companies.",
      },
      { property: "og:title", content: "Upcount Online | Digital Ops Partner" },
      {
        property: "og:description",
        content:
          "Plain-language notes on operations, finance, and growth for people running small companies.",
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
