import { createFileRoute } from "@tanstack/react-router";
import { useTemplate } from "@/core/useTemplate";
import { TermsPage } from "@/templates/gamerspinas/Info";

const description = "The terms for using SavePHoint.";
export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [{ title: "Terms of Service — SavePHoint" }, { name: "description", content: description }, { property: "og:title", content: "Terms of Service — SavePHoint" }, { property: "og:description", content: description }],
    links: [{ rel: "canonical", href: "/terms" }],
  }),
  component: Page,
});
function Page() {
  const { Header, Footer } = useTemplate();
  return <div className="min-h-screen bg-background"><Header /><main><TermsPage /></main><Footer /></div>;
}
