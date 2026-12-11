import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { useTemplate } from "@/core/useTemplate";
import { findReview } from "@/core/reviews";
import { ReviewArticle } from "@/templates/gamerspinas/Reviews";

export const Route = createFileRoute("/reviews/$slug")({
  loader: ({ params }) => {
    const review = findReview(params.slug);
    if (!review) throw notFound();
    return { slug: review.slug, title: review.title, excerpt: review.excerpt };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [{ title: `${loaderData.title} — GamersPinas` }, { name: "description", content: loaderData.excerpt }, { property: "og:title", content: loaderData.title }, { property: "og:type", content: "article" }]
      : [{ title: "Review — GamersPinas" }, { name: "robots", content: "noindex" }],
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
  return <Shell><section className="gp-page gp-paper"><div className="gp-wrap"><h1 className="gp-display">REVIEW NOT FOUND</h1><p><Link to="/reviews">Back to reviews</Link></p></div></section></Shell>;
}
function Page() {
  const { slug } = Route.useLoaderData();
  const review = findReview(slug)!;
  return <Shell><ReviewArticle review={review} /></Shell>;
}
