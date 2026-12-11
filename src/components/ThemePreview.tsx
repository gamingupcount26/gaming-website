import { useMemo } from "react";
import { resolveTemplate } from "@/templates/registry";
import { siteConfig } from "@/config/site";
import { scopeCss } from "@/lib/scope-css";
import type { ArticlePageData, Post } from "@/core/contracts";

export interface ThemePreviewInput {
  themeId: string;
  title: string;
  excerpt: string;
  content: string;
  featured_image: string;
  category: string;
  tags: string[];
  author_name: string;
  author_role: string;
  author_avatar: string;
  faqs: { question: string; answer: string }[];
  custom_css: string;
}

/**
 * Live, non-interactive preview of the article page rendered with the theme
 * currently selected in the editor. Presentation only — no data fetching.
 */
export function ThemePreview({
  draft,
  scale = 0.55,
  height = 520,
}: {
  draft: ThemePreviewInput;
  scale?: number;
  height?: number;
}) {
  const template = resolveTemplate(draft.themeId || siteConfig.template);

  const data = useMemo<ArticlePageData>(() => {
    const post: Post = {
      id: "preview",
      title: draft.title || "Your headline appears here",
      slug: "preview",
      excerpt: draft.excerpt || "A one-line summary of the article shows up in this spot.",
      content:
        draft.content ||
        "<p>Start writing the body of your article and it will render here, exactly as readers will see it.</p>",
      featured_image: draft.featured_image || null,
      category: draft.category || "Uncategorised",
      tags: draft.tags,
      status: "draft",
      published_at: new Date().toISOString(),
      author_name: draft.author_name || null,
      author_role: draft.author_role || null,
      author_avatar: draft.author_avatar || null,
      faqs: draft.faqs?.filter((f) => f?.question) ?? [],
    };
    return {
      loading: false,
      error: null,
      post,
      relatedPosts: [],
      headings: [],
      contentRef: () => {},
      onContentClick: () => {},
      onCopyLink: () => {},
      onJumpToHeading: () => {},
    };
  }, [draft]);

  const Article = template.Article;

  const scopedCss = useMemo(
    () => scopeCss(draft.custom_css || "", ".theme-preview-scope"),
    [draft.custom_css],
  );

  return (
    <div
      className="theme-preview-scope overflow-hidden rounded-2xl border border-border bg-background"
      style={{ height }}
    >
      {scopedCss ? <style dangerouslySetInnerHTML={{ __html: scopedCss }} /> : null}
      <div
        aria-hidden
        className="pointer-events-none origin-top-left"
        style={{ width: `${100 / scale}%`, transform: `scale(${scale})` }}
      >
        <div className="post-custom-theme">
          <Article data={data} />
        </div>
      </div>
    </div>
  );
}
