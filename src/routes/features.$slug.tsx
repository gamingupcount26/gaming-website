import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { useTemplate } from "@/core/useTemplate";
import { findFeature } from "@/core/features";
import { FeatureArticle } from "@/templates/gamerspinas/Features";

export const Route = createFileRoute("/features/$slug")({
  loader: ({ params }) => {
    const f = findFeature(params.slug);
    if (!f) throw notFound();
    return { slug: f.slug, title: f.title, excerpt: f.excerpt };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [{ title: `${loaderData.title} — GamersPinas` }, { name: "description", content: loaderData.excerpt }, { property: "og:title", content: loaderData.title }, { property: "og:type", content: "article" }]
      : [{ title: "Feature — GamersPinas" }, { name: "robots", content: "noindex" }],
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
  return <Shell><section className="gp-page gp-paper"><div className="gp-wrap"><h1 className="gp-display">STORY NOT FOUND</h1><p><Link to="/features">Back to features</Link></p></div></section></Shell>;
}
function Page() {
  const { slug } = Route.useLoaderData();
  return <Shell><FeatureArticle feature={findFeature(slug)!} /></Shell>;
}
