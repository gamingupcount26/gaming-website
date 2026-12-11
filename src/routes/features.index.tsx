import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { useTemplate } from "@/core/useTemplate";
import { FeaturesPage } from "@/templates/gamerspinas/Features";

const searchSchema = z.object({
  category: z.string().optional().catch(undefined),
  sort: z.string().optional().catch(undefined),
  q: z.string().optional().catch(undefined),
  page: z.number().optional().catch(undefined),
});
const description = "In-depth stories, analysis, interviews, and long-form features on the Filipino gaming scene.";
export const Route = createFileRoute("/features/")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [{ title: "Features — GamersPinas" }, { name: "description", content: description }, { property: "og:title", content: "Features — GamersPinas" }, { property: "og:description", content: description }, { property: "og:url", content: "/features" }],
    links: [{ rel: "canonical", href: "/features" }],
  }),
  component: Page,
});
function Page() {
  const { Header, Footer } = useTemplate();
  return <div className="min-h-screen bg-background"><Header /><main><FeaturesPage /></main><Footer /></div>;
}
