import { createFileRoute } from "@tanstack/react-router";
import { useTemplate } from "@/core/useTemplate";
import { AboutPage } from "@/templates/gamerspinas/Info";

const description = "About GamersPinas, the Philippines' home for gaming news, and the team behind it.";
export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [{ title: "About Us — GamersPinas" }, { name: "description", content: description }, { property: "og:title", content: "About Us — GamersPinas" }, { property: "og:description", content: description }],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: Page,
});
function Page() {
  const { Header, Footer } = useTemplate();
  return <div className="min-h-screen bg-background"><Header /><main><AboutPage /></main><Footer /></div>;
}
