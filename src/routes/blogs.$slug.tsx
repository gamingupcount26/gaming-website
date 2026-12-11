import { createFileRoute } from "@tanstack/react-router";
import { useMemo } from "react";
import { useArticlePageData } from "@/core/hooks";
import { useTemplate } from "@/core/useTemplate";
import { scopeCss } from "@/lib/scope-css";

export const Route = createFileRoute("/blogs/$slug")({
  head: ({ params }) => ({
    meta: [
      { title: `Article — Upcount Online` },
      { name: "description", content: "A practical business article from Upcount Online." },
      { property: "og:type", content: "article" },
      { property: "og:url", content: `/blogs/${params.slug}` },
    ],
    links: [{ rel: "canonical", href: `/blogs/${params.slug}` }],
  }),
  component: BlogDetailPage,
});

function BlogDetailPage() {
  const { slug } = Route.useParams();
  const data = useArticlePageData(slug);
  const { Header, Footer, Article } = useTemplate(data.post?.theme);

  const scopedCss = useMemo(
    () => (data.post?.custom_css ? scopeCss(data.post.custom_css, ".post-custom-theme") : ""),
    [data.post?.custom_css],
  );

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="post-custom-theme">
        {scopedCss && <style dangerouslySetInnerHTML={{ __html: scopedCss }} />}
        <Article data={data} />
      </main>
      <Footer />
    </div>
  );
}
