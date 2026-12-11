import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { formatDate } from "@/lib/utils";

interface BlogCardProps {
  blog: {
    id: string;
    title: string;
    slug: string;
    excerpt: string;
    featured_image: string | null;
    category: string;
    city: string;
    published_at: string;
    status: string;
  };
  variant?: "default" | "featured" | "compact";
}

export function BlogCard({ blog, variant = "default" }: BlogCardProps) {
  if (variant === "compact") {
    return (
      <Link to="/blogs/$slug" params={{ slug: blog.slug }} className="group grid grid-cols-[auto_minmax(0,1fr)] gap-4">
        <div className="h-20 w-20 shrink-0 overflow-hidden bg-cream">
          {blog.featured_image && (
            <img src={blog.featured_image} alt={blog.title} loading="lazy" className="h-full w-full object-cover" />
          )}
        </div>
        <div className="min-w-0 self-center">
          <p className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground">{blog.category}</p>
          <h3 className="mt-1 line-clamp-2 text-sm font-semibold tracking-tight text-foreground">{blog.title}</h3>
        </div>
      </Link>
    );
  }

  return (
    <Link to="/blogs/$slug" params={{ slug: blog.slug }} className="group block">
      <div className={`overflow-hidden bg-cream ${variant === "featured" ? "aspect-[16/10]" : "aspect-[4/3]"}`}>
        {blog.featured_image ? (
          <img
            src={blog.featured_image}
            alt={blog.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="grid h-full w-full place-items-center text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
            No image
          </div>
        )}
      </div>
      <div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
        <div className="min-w-0">
          <p className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
            {blog.category}
            {blog.published_at ? ` · ${formatDate(blog.published_at)}` : ""}
          </p>
          <h3 className="mt-1.5 line-clamp-2 text-lg font-semibold tracking-tight text-foreground">{blog.title}</h3>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">{blog.excerpt}</p>
        </div>
        <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </div>
    </Link>
  );
}
