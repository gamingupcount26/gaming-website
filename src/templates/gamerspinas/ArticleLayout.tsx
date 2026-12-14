import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import type { SearchTo } from "@/core/site-search";
import "./article.css";

export interface TrendingStory {
  id: string;
  title: string;
  meta: string;
  link: SearchTo;
}

/** Shared editorial frame: a comfortable reading column with same-section discovery alongside it. */
export function ArticleLayout({ children, trending, section }: { children: ReactNode; trending: TrendingStory[]; section: string }) {
  return <div className={`gp-article-layout${trending.length ? "" : " gp-article-layout-single"}`}>
    <div className="gp-article-main">{children}</div>
    {trending.length > 0 && <aside className="gp-article-trending" aria-label={`Trending in ${section}`}>
      <h2>TRENDING</h2>
      <div className="gp-article-trending-list">
        {trending.slice(0, 4).map((story) => <Link key={story.id} to={story.link.to} params={{ slug: story.link.slug }} className="gp-article-trending-item">
          <h3>{story.title}</h3>
          <p>{story.meta}</p>
        </Link>)}
      </div>
    </aside>}
  </div>;
}

export function ArticleByline({ author, meta }: { author: string; meta: string }) {
  return <div className="gp-article-byline">
    <span className="gp-article-avatar" aria-hidden="true">SP</span>
    <div><strong>{author}</strong><p>{meta}</p></div>
  </div>;
}
