import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { useTemplate } from "@/core/useTemplate";
import { EsportsPage } from "@/templates/gamerspinas/Esports";

const searchSchema = z.object({
  category: z.string().optional().catch(undefined),
  region: z.string().optional().catch(undefined),
  q: z.string().optional().catch(undefined),
  page: z.number().optional().catch(undefined),
});
const description = "Philippine esports news, match results, team updates, tournaments and coverage.";
export const Route = createFileRoute("/esports/")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [{ title: "Esports — GamersPinas" }, { name: "description", content: description }, { property: "og:title", content: "Esports — GamersPinas" }, { property: "og:description", content: description }, { property: "og:url", content: "/esports" }],
    links: [{ rel: "canonical", href: "/esports" }],
  }),
  component: Page,
});
function Page() {
  const { Header, Footer } = useTemplate();
  return <div className="min-h-screen bg-background"><Header /><main><EsportsPage /></main><Footer /></div>;
}
