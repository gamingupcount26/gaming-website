import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { useTemplate } from "@/core/useTemplate";
import { findTournament } from "@/core/esports";
import { TournamentView } from "@/templates/gamerspinas/Esports";

export const Route = createFileRoute("/esports/tournaments/$slug")({
  loader: ({ params }) => {
    const f = findTournament(params.slug);
    if (!f) throw notFound();
    return { slug: f.slug, title: f.name, excerpt: f.description };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [{ title: `${loaderData.title} — GamersPinas` }, { name: "description", content: loaderData.excerpt }, { property: "og:title", content: loaderData.title }, { property: "og:type", content: "website" }]
      : [{ title: "Tournament — GamersPinas" }, { name: "robots", content: "noindex" }],
  }),
  component: Page,
  notFoundComponent: Missing,
  errorComponent: ({ error }: ErrorComponentProps) => <Shell><p className="gp-wrap">{error instanceof Error ? error.message : "Something went wrong."}</p></Shell>,
});
function Shell({ children }: { children: React.ReactNode }) {
  const { Header, Footer } = useTemplate();
  return <div className="min-h-screen bg-background"><Header /><main>{children}</main><Footer /></div>;
}
function Missing() {
  return <Shell><section className="gp-page gp-paper"><div className="gp-wrap"><h1 className="gp-display">TOURNAMENT NOT FOUND</h1><p><Link to="/esports">Back to esports</Link></p></div></section></Shell>;
}
function Page() {
  const { slug } = Route.useLoaderData();
  return <Shell><TournamentView t={findTournament(slug)!} /></Shell>;
}
