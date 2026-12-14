/**
 * CORE HOOKS — bind the data layer to React and produce the
 * page-data objects defined by the template contract.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type {
  ArticlePageData,
  AuthorPageData,
  BlogPageData,
  CategoryPageData,
  HomePageData,
  Heading,
  Post,
  SearchPageData,
} from "./contracts";
import {
  extractHeadings,
  getArticle,
  getAuthorData,
  getBlogListing,
  getCategoryData,
  getHomepageData,
  getRelatedPosts,
  incrementViewCount,
  searchPosts,
  toCategories,
} from "./data";

export function useHomePageData(): HomePageData {
  const [state, setState] = useState<Omit<HomePageData, "loading">>({
    featuredPost: null,
    latestPosts: [],
    featuredPosts: [],
    categories: [],
    stats: { articles: 0, categories: 0, authors: 0 },
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    getHomepageData()
      .then((data) => {
        if (!cancelled) {
          setState(data);
          setLoading(false);
        }
      })
      .catch(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, []);

  return { ...state, loading };
}

export function useBlogPageData(args: {
  query: string;
  category: string;
  onQueryChange: (q: string) => void;
  onCategoryChange: (c: string) => void;
  onClearFilters: () => void;
}): BlogPageData {
  const { query, category } = args;
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    getBlogListing({ query, category, limit: 200 })
      .then((data) => {
        if (!cancelled) {
          setPosts(data);
          setLoading(false);
        }
      })
      .catch(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [query, category]);

  const categories = useMemo(() => toCategories(posts), [posts]);

  return {
    loading,
    posts,
    categories,
    query,
    activeCategory: category,
    onQueryChange: args.onQueryChange,
    onCategoryChange: args.onCategoryChange,
    onClearFilters: args.onClearFilters,
  };
}

export function useArticlePageData(slug: string): ArticlePageData {
  const [post, setPost] = useState<Post | null>(null);
  const [relatedPosts, setRelatedPosts] = useState<Post[]>([]);
  const [headings, setHeadings] = useState<Heading[]>([]);
  const [loading, setLoading] = useState(true);
  const nodeRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    (async () => {
      const data = await getArticle(slug);
      if (cancelled) return;
      setPost(data);
      setLoading(false);
      if (!data) return;
      incrementViewCount(data.id);
      const related = await getRelatedPosts(data, 4);
      if (!cancelled) setRelatedPosts(related);
    })().catch(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [slug]);

  useEffect(() => {
    if (!post?.content) return;
    setHeadings(extractHeadings(post.content));
  }, [post?.content]);

  const decorate = useCallback(() => {
    const container = nodeRef.current;
    if (!container) return;
    Array.from(container.querySelectorAll("h2, h3, h4")).forEach((el, index) => {
      if (!el.id) el.id = `section-${index}`;
    });
    Array.from(container.querySelectorAll("a")).forEach((el) => {
      const href = el.getAttribute("href") || "";
      if (href.startsWith("#")) return;
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    });
  }, []);

  useEffect(() => {
    decorate();
  }, [post?.content, decorate]);

  const contentRef = useCallback(
    (node: HTMLElement | null) => {
      nodeRef.current = node;
      if (node) decorate();
    },
    [decorate],
  );

  const onContentClick = useCallback((event: React.MouseEvent<HTMLElement>) => {
    const anchor = (event.target as HTMLElement).closest("a");
    if (!anchor || !nodeRef.current?.contains(anchor)) return;
    const href = anchor.getAttribute("href");
    if (!href || href.startsWith("#")) return;
    event.preventDefault();
    event.stopPropagation();
    window.open(new URL(href, window.location.href).href, "_blank", "noopener,noreferrer");
  }, []);

  const onCopyLink = useCallback(() => {
    navigator.clipboard?.writeText(window.location.href);
  }, []);

  const onJumpToHeading = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 100;
    window.scrollTo({ top, behavior: "smooth" });
    window.history.replaceState(null, "", `#${id}`);
  }, []);

  return {
    loading,
    post,
    relatedPosts,
    headings,
    contentRef,
    onContentClick,
    onCopyLink,
    onJumpToHeading,
  };
}

export function useCategoryPageData(categorySlug: string): CategoryPageData {
  const [state, setState] = useState<Omit<CategoryPageData, "loading">>({
    category: null,
    posts: [],
    categories: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    getCategoryData(categorySlug)
      .then((data) => {
        if (!cancelled) {
          setState(data);
          setLoading(false);
        }
      })
      .catch(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [categorySlug]);

  return { ...state, loading };
}

export function useAuthorPageData(authorSlug: string): AuthorPageData {
  const [state, setState] = useState<Omit<AuthorPageData, "loading">>({ author: null, posts: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    getAuthorData(authorSlug)
      .then((data) => {
        if (!cancelled) {
          setState(data);
          setLoading(false);
        }
      })
      .catch(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [authorSlug]);

  return { ...state, loading };
}

export function useSearchPageData(args: { query: string; onQueryChange: (q: string) => void }): SearchPageData {
  const [results, setResults] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    searchPosts(args.query)
      .then((data) => {
        if (!cancelled) {
          setResults(data);
          setLoading(false);
        }
      })
      .catch(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [args.query]);

  return { loading, query: args.query, results, onQueryChange: args.onQueryChange };
}
