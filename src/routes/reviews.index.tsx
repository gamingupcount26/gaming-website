import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { useTemplate } from "@/core/useTemplate";
import { ReviewsPage } from "@/templates/gamerspinas/Reviews";

const searchSchema = z.object({
  category: z.string().optional().catch(undefined),
  sort: z.string().optional().catch(undefined),
  q: z.string().optional().catch(undefined),
  min: z.number().optional().catch(undefined),
  page: z.number().optional().catch(undefined),
});

export const Route = createFileRoute("/reviews/")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "Reviews — GamersPinas" },
      { name: "description", content: "In-depth, honest, and Filipino-focused reviews on the latest games, hardware, and gear." },
      { property: "og:title", content: "Reviews — GamersPinas" },
      { property: "og:description", content: "In-depth, honest, and Filipino-focused reviews on the latest games, hardware, and gear." },
      { property: "og:url", content: "/reviews" },
    ],
    links: [{ rel: "canonical", href: "/reviews" }],
  }),
  component: Page,
});

function Page() {
  const { Header, Footer } = useTemplate();
  return <div className="min-h-screen bg-background"><Header /><main><ReviewsPage /></main><Footer /></div>;
}
