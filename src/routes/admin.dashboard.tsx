import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Pencil, Plus, ExternalLink } from "lucide-react";
import { AdminShell } from "@/components/AdminShell";
import { supabase } from "@/lib/supabase";
import { formatDate } from "@/lib/utils";

export const Route = createFileRoute("/admin/dashboard")({
  head: () => ({ meta: [{ title: "Admin Dashboard — Upcount Online" }] }),
  component: DashboardPage,
});

function DashboardPage() {
  const [blogs, setBlogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from("blogs")
        .select("id, title, slug, status, category, city, published_at, view_count, featured_image")
        .order("created_at", { ascending: false });
      setBlogs(data || []); setLoading(false);
    })();
  }, []);

  return (
    <AdminShell title="Dashboard">
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-charcoal-light">{loading ? "Loading…" : `${blogs.length} post${blogs.length === 1 ? "" : "s"}`}</p>
        <Link to="/admin/blogs/new" className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-cream hover:bg-terracotta">
          <Plus className="h-4 w-4" /> New post
        </Link>
      </div>

      <div className="overflow-hidden rounded-2xl border border-border bg-paper">
        <table className="w-full text-sm">
          <thead className="bg-cream text-left text-xs uppercase tracking-wider text-charcoal-light">
            <tr>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">City</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Published</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {blogs.map((b) => (
              <tr key={b.id} className="border-t border-border">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    {b.featured_image && <img src={b.featured_image} alt="" className="h-10 w-14 rounded object-cover" />}
                    <span className="font-semibold text-ink line-clamp-1">{b.title}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-charcoal-light">{b.category}</td>
                <td className="px-4 py-3 text-charcoal-light">{b.city || "—"}</td>
                <td className="px-4 py-3">
                  <span className={`rounded-full px-2 py-0.5 text-xs font-bold ${b.status === "published" ? "bg-terracotta/15 text-terracotta" : "bg-muted text-charcoal-light"}`}>
                    {b.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-charcoal-light">{b.published_at ? formatDate(b.published_at) : "—"}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-2">
                    {b.status === "published" && (
                      <Link to="/blogs/$slug" params={{ slug: b.slug }} className="rounded-full border border-border p-1.5 hover:bg-cream" title="View">
                        <ExternalLink className="h-3.5 w-3.5" />
                      </Link>
                    )}
                    <Link to="/admin/blogs/$id" params={{ id: b.id }} className="inline-flex items-center gap-1 rounded-full bg-ink px-3 py-1 text-xs font-semibold text-cream">
                      <Pencil className="h-3 w-3" /> Edit
                    </Link>
                  </div>
                </td>
              </tr>
            ))}
            {!loading && blogs.length === 0 && (
              <tr><td colSpan={6} className="px-4 py-10 text-center text-charcoal-light">No posts yet. <Link to="/admin/blogs/new" className="text-terracotta font-semibold">Create your first one.</Link></td></tr>
            )}
          </tbody>
        </table>
      </div>
    </AdminShell>
  );
}