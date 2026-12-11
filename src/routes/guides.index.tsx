import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { useTemplate } from "@/core/useTemplate";
import { GuidesPage } from "@/templates/gamerspinas/Guides";

const searchSchema = z.object({
  category: z.string().optional().catch(undefined),
  sort: z.string().optional().catch(undefined),
  q: z.string().optional().catch(undefined),
  page: z.number().optional().catch(undefined),
});
const description = "Game guides, walkthroughs, builds, tips and hardware how-tos for Filipino gamers.";
export const Route = createFileRoute("/guides/")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [{ title: "Guides — GamersPinas" }, { name: "description", content: description }, { property: "og:title", content: "Guides — GamersPinas" }, { property: "og:description", content: description }, { property: "og:url", content: "/guides" }],
    links: [{ rel: "canonical", href: "/guides" }],
  }),
  component: Page,
});
function Page() {
  const { Header, Footer } = useTemplate();
  return <div className="min-h-screen bg-background"><Header /><main><GuidesPage /></main><Footer /></div>;
}
