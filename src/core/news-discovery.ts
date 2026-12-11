import type { Post } from "./contracts";
export const newsCategories = ["Game Releases", "Updates", "Esports", "Industry", "Hardware"];
export const newsPlatforms = ["PC", "PlayStation", "Xbox", "Nintendo", "Mobile"];
export interface NewsSelection {
  q?: string;
  category?: string;
  categories?: string[];
  platforms?: string[];
  sort?: string;
  page?: number;
}
export function platformsForPost(post: Post): string[] {
  return post.platforms ?? (post.tags ?? []).filter((tag) => newsPlatforms.includes(tag));
}
export function discoverNews(posts: Post[], selection: NewsSelection, pageSize = 6) {
  const categories = selection.categories?.length
    ? selection.categories
    : selection.category
      ? [selection.category]
      : [];
  const term = (selection.q ?? "").trim().toLowerCase();
  const filtered = posts.filter(
    (post) =>
      (!categories.length || categories.includes(post.category)) &&
      (!selection.platforms?.length ||
        platformsForPost(post).some((p) => selection.platforms?.includes(p))) &&
      (!term ||
        `${post.title} ${post.excerpt} ${(post.tags ?? []).join(" ")}`
          .toLowerCase()
          .includes(term)),
  );
  const timestamp = (p: Post) => Date.parse(p.published_at) || 0;
  filtered.sort((a, b) =>
    selection.sort === "oldest"
      ? timestamp(a) - timestamp(b)
      : selection.sort === "popular"
        ? (b.views ?? 0) - (a.views ?? 0) || timestamp(b) - timestamp(a)
        : timestamp(b) - timestamp(a),
  );
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const page = Math.min(pages, Math.max(1, Math.floor(selection.page ?? 1) || 1));
  return {
    all: filtered,
    posts: filtered.slice((page - 1) * pageSize, page * pageSize),
    total: filtered.length,
    pages,
    page,
  };
}
export function paginationItems(page: number, pages: number): (number | "…")[] {
  const items: (number | "…")[] = [];
  for (let n = 1; n <= pages; n++) {
    if (pages <= 7 || n === 1 || n === pages || Math.abs(n - page) <= 1) items.push(n);
    else if (items.at(-1) !== "…") items.push("…");
  }
  return items;
}
