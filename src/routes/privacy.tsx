import { createFileRoute } from "@tanstack/react-router";
import { useTemplate } from "@/core/useTemplate";
import { PrivacyPage } from "@/templates/gamerspinas/Info";

const description = "How GamersPinas collects, uses and protects your information.";
export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [{ title: "Privacy Policy — GamersPinas" }, { name: "description", content: description }, { property: "og:title", content: "Privacy Policy — GamersPinas" }, { property: "og:description", content: description }],
    links: [{ rel: "canonical", href: "/privacy" }],
  }),
  component: Page,
});
function Page() {
  const { Header, Footer } = useTemplate();
  return <div className="min-h-screen bg-background"><Header /><main><PrivacyPage /></main><Footer /></div>;
}
