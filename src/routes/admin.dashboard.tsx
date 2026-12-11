import { createFileRoute, Link } from "@tanstack/react-router";
import { useCallback, useEffect, useMemo, useState } from "react";
import { z } from "zod";
import { Pencil, Plus, ExternalLink, Trash2, Eye, EyeOff, Search, Star, Download } from "lucide-react";
import { AdminShell } from "@/components/AdminShell";
import { supabase, contentDb } from "@/lib/supabase";
import { samplePosts } from "@/core/gaming-samples";
import { cmsSections, ensureCms, importSamples, type CmsRow, type CmsSection } from "@/core/cms";

const searchSchema = z.object({
  section: z.string().optional().catch(undefined),
  status: z.string().optional().catch(undefined),
  q: z.string().optional().catch(undefined),
});
export const Route = createFileRoute("/admin/dashboard")({
  validateSearch: searchSchema,
  head: () => ({ meta: [{ title: "Admin — GamersPinas" }, { name: "robots", content: "noindex" }] }),
  component: DashboardPage,
});

type Row = Pick<CmsRow, "id" | "title" | "slug" | "section" | "category" | "status" | "is_featured" | "published_at" | "updated_at" | "featured_image" | "view_count">;
const fmt = (d: string | null) => d ? new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" }).format(new Date(d)) : "—";

function ViewLink({ r }: { r: Row }) {
  const p = { params: { slug: r.slug }, className: "gp-admin-icon", title: "View on site", target: "_blank" as const };
  switch (r.section) {
    case "reviews": return <Link to="/reviews/$slug" {...p}><ExternalLink size={15} /></Link>;
    case "features": return <Link to="/features/$slug" {...p}><ExternalLink size={15} /></Link>;
    case "esports": return <Link to="/esports/$slug" {...p}><ExternalLink size={15} /></Link>;
    case "guides": return <Link to="/guides/$slug" {...p}><ExternalLink size={15} /></Link>;
    default: return <Link to="/news/$slug" {...p}><ExternalLink size={15} /></Link>;
  }
}

function DashboardPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [q, setQ] = useState(search.q ?? "");
  const section = search.section ?? "";
  const status = search.status ?? "";

  const load = useCallback(async () => {
    setLoading(true); setError("");
    const { data, error } = await contentDb.from("blogs")
      .select("id, title, slug, section, category, status, is_featured, published_at, updated_at, featured_image, view_count")
      .order("updated_at", { ascending: false }).limit(1000);
    if (error) setError(error.code === "PGRST205" || error.message.includes("section") ? "The content database isn't set up yet. Run the GamersPinas setup script in your database, then reload this page." : error.message);
    setRows((data as unknown as Row[]) || []); setLoading(false);
  }, []);
  useEffect(() => { load(); }, [load]);

  const counts = useMemo(() => Object.fromEntries(cmsSections.map((s) => [s.id, rows.filter((r) => r.section === s.id).length])), [rows]);
  const shown = rows.filter((r) => (!section || r.section === section) && (!status || r.status === status) && (!search.q || r.title.toLowerCase().includes(search.q.toLowerCase())));
  const go = (patch: Record<string, string | undefined>) => navigate({ to: ".", search: (prev) => ({ ...prev, ...patch }) });

  async function togglePublish(r: Row) {
    const next = r.status === "published" ? "draft" : "published";
    const { error } = await contentDb.from("blogs").update({ status: next, published_at: next === "published" ? (r.published_at ?? new Date().toISOString()) : r.published_at, updated_at: new Date().toISOString() }).eq("id", r.id);
    if (error) return setError(error.message);
    setNotice(next === "published" ? `"${r.title}" is now live.` : `"${r.title}" moved to drafts.`); await ensureCms(true); load();
  }
  async function toggleFeatured(r: Row) {
    const { error } = await contentDb.from("blogs").update({ is_featured: !r.is_featured }).eq("id", r.id);
    if (error) return setError(error.message);
    await ensureCms(true); load();
  }
  const [importing, setImporting] = useState(false);
  async function addSamples() {
    if (!window.confirm("Copy all the sample stories from every section into your dashboard as published posts you can edit or delete?")) return;
    setImporting(true); setError(""); setNotice("");
    try {
      const n = await importSamples(samplePosts);
      setNotice(n ? `Imported ${n} sample posts. Edit or delete them any time.` : "All sample posts are already in your dashboard.");
      await ensureCms(true); await load();
    } catch (e) { setError(e instanceof Error ? e.message : "Import failed."); }
    finally { setImporting(false); }
  }
  async function remove(r: Row) {
    if (!window.confirm(`Delete "${r.title}"? This can't be undone.`)) return;
    const { error } = await contentDb.from("blogs").delete().eq("id", r.id);
    if (error) return setError(error.message);
    setNotice(`Deleted "${r.title}".`); await ensureCms(true); load();
  }

  return (
    <AdminShell title="CONTENT" actions={<div className="gp-admin-headbtns"><button type="button" className="gp-button gp-button-ghost" onClick={addSamples} disabled={importing}><Download size={16} /> {importing ? "Importing…" : "Import sample content"}</button><Link to="/admin/content/new" search={{ section: section || undefined }} className="gp-button"><Plus size={16} /> New {cmsSections.find((s) => s.id === section)?.label.replace(/s$/, "") ?? "content"}</Link></div>}>
      {error && <p className="gp-admin-alert" role="alert">{error}</p>}
      {notice && <p className="gp-admin-ok" role="status">{notice}</p>}
      <div className="gp-admin-tabs" role="tablist" aria-label="Sections">
        <button role="tab" aria-selected={!section} className={!section ? "is-active" : ""} onClick={() => go({ section: undefined })}>All <span>{rows.length}</span></button>
        {cmsSections.map((s) => <button key={s.id} role="tab" aria-selected={section === s.id} className={section === s.id ? "is-active" : ""} onClick={() => go({ section: s.id })}>{s.label} <span>{counts[s.id]}</span></button>)}
      </div>
      <div className="gp-admin-tools">
        <form onSubmit={(e) => { e.preventDefault(); go({ q: q.trim() || undefined }); }} className="gp-admin-search"><Search size={16} /><input aria-label="Search content" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search titles…" /></form>
        <select aria-label="Status" value={status} onChange={(e) => go({ status: e.target.value || undefined })}><option value="">All statuses</option><option value="published">Published</option><option value="draft">Drafts</option></select>
      </div>
      <div className="gp-admin-card gp-admin-table-wrap">
        <table className="gp-admin-table">
          <thead><tr><th>Title</th><th>Section</th><th>Category</th><th>Status</th><th>Updated</th><th className="gp-r">Actions</th></tr></thead>
          <tbody>
            {shown.map((r) => <tr key={r.id}>
              <td><div className="gp-admin-title">{r.featured_image ? <img src={r.featured_image} alt="" /> : <span className="gp-admin-noimg" />}<Link to="/admin/content/$id" params={{ id: r.id }}>{r.title}</Link></div></td>
              <td>{cmsSections.find((s) => s.id === r.section)?.label ?? r.section}</td>
              <td>{r.category}</td>
              <td><span className={`gp-admin-status is-${r.status}`}>{r.status === "published" ? "Published" : "Draft"}</span></td>
              <td>{fmt(r.updated_at)}</td>
              <td><div className="gp-admin-actions">
                <button className={`gp-admin-icon ${r.is_featured ? "is-on" : ""}`} title={r.is_featured ? "Remove from featured" : "Mark as featured"} aria-label={r.is_featured ? `Unfeature ${r.title}` : `Feature ${r.title}`} onClick={() => toggleFeatured(r)}><Star size={15} /></button>
                <button className="gp-admin-icon" title={r.status === "published" ? "Unpublish" : "Publish"} aria-label={r.status === "published" ? `Unpublish ${r.title}` : `Publish ${r.title}`} onClick={() => togglePublish(r)}>{r.status === "published" ? <EyeOff size={15} /> : <Eye size={15} />}</button>
                {r.status === "published" && <ViewLink r={r} />}
                <Link to="/admin/content/$id" params={{ id: r.id }} className="gp-admin-icon" title="Edit" aria-label={`Edit ${r.title}`}><Pencil size={15} /></Link>
                <button className="gp-admin-icon is-danger" title="Delete" aria-label={`Delete ${r.title}`} onClick={() => remove(r)}><Trash2 size={15} /></button>
              </div></td>
            </tr>)}
            {!loading && !shown.length && <tr><td colSpan={6} className="gp-admin-empty">{rows.length ? "Nothing matches these filters." : <>No content yet. <Link to="/admin/content/new" search={{ section: section || undefined }}>Create your first post</Link> or <button type="button" className="gp-admin-linkbtn" onClick={addSamples}>import the sample content</button>.</>}</td></tr>}
            {loading && <tr><td colSpan={6} className="gp-admin-empty">Loading…</td></tr>}
          </tbody>
        </table>
      </div>
    </AdminShell>
  );
}
