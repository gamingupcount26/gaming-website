import { useNavigate } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { ImagePlus, Loader2, Save, Trash2, Upload, X } from "lucide-react";
import { supabase, contentDb } from "@/lib/supabase";
import { cmsSections, ensureCms, htmlToText, slugify, textToHtml, uploadMedia, type CmsDetails, type CmsRow, type CmsSection } from "@/core/cms";
import { newsCategories, newsPlatforms } from "@/core/news-discovery";
import { reviewCategories } from "@/core/reviews";
import { featureCategories } from "@/core/features";
import { esportsCategories, esportsRegions, tournaments } from "@/core/esports";
import { guideCategories, guideSeries } from "@/core/guides";

const categoriesFor: Record<CmsSection, readonly string[]> = {
  news: newsCategories, reviews: reviewCategories, features: featureCategories, esports: esportsCategories, guides: guideCategories,
};

export interface Draft {
  id?: string; section: CmsSection; title: string; slug: string; excerpt: string; body: string; featured_image: string;
  category: string; tags: string[]; status: "draft" | "published"; is_featured: boolean; author_name: string;
  published_at: string | null; details: CmsDetails;
}
export function emptyDraft(section: CmsSection): Draft {
  return { section, title: "", slug: "", excerpt: "", body: "", featured_image: "", category: categoriesFor[section][0], tags: [], status: "draft", is_featured: false, author_name: "", published_at: null, details: {} };
}
export function rowToDraft(r: CmsRow): Draft {
  return { id: r.id, section: r.section, title: r.title, slug: r.slug, excerpt: r.excerpt || "", body: htmlToText(r.content), featured_image: r.featured_image || "", category: r.category, tags: r.tags || [], status: r.status === "published" ? "published" : "draft", is_featured: !!r.is_featured, author_name: r.author_name || "", published_at: r.published_at, details: r.details || {} };
}
const lines = (s: string) => s.split("\n").map((x) => x.trim()).filter(Boolean);

export function ContentEditor({ initial, userId }: { initial: Draft; userId: string }) {
  const navigate = useNavigate();
  const [d, setD] = useState<Draft>(initial);
  const [slugTouched, setSlugTouched] = useState(!!initial.id);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState<"" | "cover" | "body">("");
  const [error, setError] = useState("");
  const [saved, setSaved] = useState("");
  const coverInput = useRef<HTMLInputElement>(null);
  const bodyInput = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLTextAreaElement>(null);

  const set = <K extends keyof Draft>(k: K, v: Draft[K]) => { setSaved(""); setD((p) => ({ ...p, [k]: v })); };
  const det = <K extends keyof CmsDetails>(k: K, v: CmsDetails[K]) => { setSaved(""); setD((p) => ({ ...p, details: { ...p.details, [k]: v } })); };

  async function onCover(file?: File) {
    if (!file) return; setError(""); setUploading("cover");
    try { set("featured_image", await uploadMedia(file)); } catch (e) { setError(e instanceof Error ? e.message : "Upload failed"); }
    setUploading("");
  }
  async function onBodyImage(file?: File) {
    if (!file) return; setError(""); setUploading("body");
    try {
      const url = await uploadMedia(file);
      const ta = bodyRef.current; const pos = ta?.selectionStart ?? d.body.length;
      const snippet = `\n\n![${file.name.replace(/\.[^.]+$/, "")}](${url})\n\n`;
      set("body", (d.body.slice(0, pos) + snippet + d.body.slice(pos)).replace(/^\n+/, ""));
    } catch (e) { setError(e instanceof Error ? e.message : "Upload failed"); }
    setUploading("");
  }

  async function save(nextStatus?: "draft" | "published") {
    setError(""); setSaved("");
    const status = nextStatus ?? d.status;
    if (!d.title.trim()) return setError("Add a title.");
    const slug = slugify(d.slug || d.title);
    if (!slug) return setError("Add a URL name using letters or numbers.");
    if (status === "published" && d.section === "reviews" && !(Number(d.details.score) >= 0 && Number(d.details.score) <= 10 && d.details.score !== undefined)) return setError("Reviews need a score between 0 and 10 before publishing.");
    setSaving(true);
    const now = new Date().toISOString();
    const payload = {
      section: d.section, title: d.title.trim(), slug, excerpt: d.excerpt.trim() || null, content: textToHtml(d.body),
      featured_image: d.featured_image || null, category: d.category, tags: d.tags, status, is_featured: d.is_featured,
      author_name: d.author_name.trim() || null, details: d.details, updated_at: now,
      published_at: status === "published" ? (d.published_at ?? now) : d.published_at,
      meta_title: d.title.trim(), meta_description: d.excerpt.trim() || null,
    };
    const res = d.id
      ? await contentDb.from("blogs").update(payload as never).eq("id", d.id).select("id").single()
      : await contentDb.from("blogs").insert({ ...payload, author_id: userId } as never).select("id").single();
    setSaving(false);
    if (res.error) {
      const m = res.error.message;
      return setError(m.includes("duplicate key") ? "Another post already uses this URL name. Change it and save again." : m.includes("row-level security") ? "Saving was blocked: this account needs admin access." : m);
    }
    await ensureCms(true);
    const id = (res.data as { id: string }).id;
    setD((p) => ({ ...p, id, slug, status, published_at: payload.published_at }));
    setSaved(status === "published" ? "Published — it's live on the site." : "Saved as draft.");
    if (!d.id) navigate({ to: "/admin/content/$id", params: { id }, replace: true });
  }
  async function remove() {
    if (!d.id || !window.confirm(`Delete "${d.title}"? This can't be undone.`)) return;
    const { error } = await contentDb.from("blogs").delete().eq("id", d.id);
    if (error) return setError(error.message);
    await ensureCms(true);
    navigate({ to: "/admin/dashboard", search: { section: d.section } });
  }

  const cats = categoriesFor[d.section];
  return (
    <form className="gp-admin-editor" onSubmit={(e) => { e.preventDefault(); save(); }}>
      <div className="gp-admin-col">
        <div className="gp-admin-card">
          <label className="gp-field"><span>Section</span>
            <select value={d.section} disabled={!!d.id} onChange={(e) => { const s = e.target.value as CmsSection; setD((p) => ({ ...p, section: s, category: categoriesFor[s][0], details: {} })); }}>
              {cmsSections.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
            </select>
            {d.id && <small>The section can't be changed after creating a post.</small>}
          </label>
          <label className="gp-field"><span>Title</span>
            <input value={d.title} required onChange={(e) => { const t = e.target.value; setD((p) => ({ ...p, title: t, slug: slugTouched ? p.slug : slugify(t) })); setSaved(""); }} placeholder="e.g. Black Myth: Wukong Review" />
          </label>
          <label className="gp-field"><span>URL name</span>
            <input value={d.slug} onChange={(e) => { setSlugTouched(true); set("slug", e.target.value); }} placeholder="black-myth-wukong-review" />
            <small>Page address: {cmsSections.find((s) => s.id === d.section)?.path}/{slugify(d.slug || d.title) || "…"}</small>
          </label>
          <label className="gp-field"><span>Short summary</span>
            <textarea rows={3} value={d.excerpt} onChange={(e) => set("excerpt", e.target.value)} placeholder="One or two sentences shown on cards and in search." />
          </label>
          <div className="gp-field"><div className="gp-field-row"><span>Article body</span>
            <button type="button" className="gp-admin-ghost" onClick={() => bodyInput.current?.click()} disabled={!!uploading}>{uploading === "body" ? <Loader2 size={14} className="gp-spin" /> : <ImagePlus size={14} />} Insert image</button></div>
            <textarea ref={bodyRef} rows={18} value={d.body} onChange={(e) => set("body", e.target.value)} placeholder={"Write your article here.\n\nLeave a blank line between paragraphs.\n\n## Start a line with two hashes for a heading"} />
            <small>Blank line = new paragraph · "## " = heading · Insert image adds an uploaded picture where your cursor is.</small>
            <input ref={bodyInput} type="file" accept="image/*" hidden onChange={(e) => { onBodyImage(e.target.files?.[0]); e.target.value = ""; }} />
          </div>
        </div>
      </div>

      <div className="gp-admin-col gp-admin-side">
        <div className="gp-admin-card">
          <p className="gp-admin-label">Status: <span className={`gp-admin-status is-${d.status}`}>{d.status === "published" ? "Published" : "Draft"}</span></p>
          {error && <p className="gp-admin-alert" role="alert">{error}</p>}
          {saved && <p className="gp-admin-ok" role="status">{saved}</p>}
          <div className="gp-admin-btns">
            <button type="button" className="gp-button" disabled={saving} onClick={() => save("published")}>{saving ? <Loader2 size={16} className="gp-spin" /> : <Upload size={16} />} {d.status === "published" ? "Update live post" : "Publish"}</button>
            <button type="button" className="gp-admin-ghost" disabled={saving} onClick={() => save("draft")}><Save size={14} /> {d.status === "published" ? "Unpublish to draft" : "Save draft"}</button>
            {d.id && <button type="button" className="gp-admin-ghost is-danger" onClick={remove}><Trash2 size={14} /> Delete</button>}
          </div>
        </div>

        <div className="gp-admin-card">
          <p className="gp-admin-label">Cover image</p>
          {d.featured_image ? <div className="gp-admin-cover"><img src={d.featured_image} alt="Cover preview" /><button type="button" aria-label="Remove cover image" onClick={() => set("featured_image", "")}><X size={16} /></button></div>
            : <button type="button" className="gp-admin-drop" onClick={() => coverInput.current?.click()} disabled={!!uploading}>{uploading === "cover" ? <Loader2 className="gp-spin" /> : <ImagePlus />}<span>{uploading === "cover" ? "Uploading…" : "Upload cover image"}</span><small>JPG, PNG or WebP · up to 10 MB</small></button>}
          {d.featured_image && <button type="button" className="gp-admin-ghost" onClick={() => coverInput.current?.click()}>Replace image</button>}
          <input ref={coverInput} type="file" accept="image/*" hidden onChange={(e) => { onCover(e.target.files?.[0]); e.target.value = ""; }} />
        </div>

        <div className="gp-admin-card">
          <label className="gp-field"><span>Category</span><select value={d.category} onChange={(e) => set("category", e.target.value)}>{cats.map((c) => <option key={c}>{c}</option>)}</select></label>
          <label className="gp-field"><span>Author</span><input value={d.author_name} onChange={(e) => set("author_name", e.target.value)} placeholder="GamersPinas Staff" /></label>
          <label className="gp-check"><input type="checkbox" checked={d.is_featured} onChange={(e) => set("is_featured", e.target.checked)} /> Feature this at the top of its page</label>

          {d.section === "news" && <fieldset className="gp-field"><legend>Platforms</legend><div className="gp-chips">{newsPlatforms.map((p) => <label key={p} className="gp-check"><input type="checkbox" checked={d.tags.includes(p)} onChange={(e) => set("tags", e.target.checked ? [...d.tags, p] : d.tags.filter((t) => t !== p))} /> {p}</label>)}</div></fieldset>}

          {d.section === "reviews" && <>
            <label className="gp-field"><span>Score (0–10)</span><input type="number" min={0} max={10} step={0.1} value={d.details.score ?? ""} onChange={(e) => det("score", e.target.value === "" ? undefined : Number(e.target.value))} /></label>
            <label className="gp-field"><span>Platform</span><input value={d.details.platform ?? ""} onChange={(e) => det("platform", e.target.value)} placeholder="PC, PS5" /></label>
            <label className="gp-field"><span>Final verdict</span><textarea rows={3} value={d.details.verdict ?? ""} onChange={(e) => det("verdict", e.target.value)} /></label>
            <label className="gp-field"><span>Pros (one per line)</span><textarea rows={4} value={(d.details.pros ?? []).join("\n")} onChange={(e) => det("pros", lines(e.target.value))} /></label>
            <label className="gp-field"><span>Cons (one per line)</span><textarea rows={4} value={(d.details.cons ?? []).join("\n")} onChange={(e) => det("cons", lines(e.target.value))} /></label>
          </>}

          {d.section === "features" && <>
            <label className="gp-check"><input type="checkbox" checked={!!d.details.seriesFeature} onChange={(e) => det("seriesFeature", e.target.checked)} /> Show as the Featured Series</label>
            <label className="gp-check"><input type="checkbox" checked={!!d.details.interview} onChange={(e) => det("interview", e.target.checked)} /> Show as the Featured Interview</label>
          </>}

          {d.section === "esports" && <>
            <label className="gp-field"><span>Game</span><input value={d.details.game ?? ""} onChange={(e) => det("game", e.target.value)} placeholder="Mobile Legends: Bang Bang" /></label>
            <label className="gp-field"><span>Region</span><select value={d.details.region ?? "Philippines"} onChange={(e) => det("region", e.target.value)}>{esportsRegions.map((r) => <option key={r}>{r}</option>)}</select></label>
            <label className="gp-field"><span>Card label</span><input value={d.details.badge ?? ""} onChange={(e) => det("badge", e.target.value)} placeholder="e.g. Esports Coverage" /></label>
            <label className="gp-field"><span>Tournament</span><select value={d.details.tournament ?? ""} onChange={(e) => det("tournament", e.target.value || undefined)}><option value="">None</option>{tournaments.map((t) => <option key={t.slug} value={t.slug}>{t.name}</option>)}</select></label>
            <label className="gp-check"><input type="checkbox" checked={!!d.details.coverage} onChange={(e) => det("coverage", e.target.checked)} /> Show in Featured Esports Coverage</label>
          </>}

          {d.section === "guides" && <>
            <label className="gp-field"><span>Game</span><input value={d.details.game ?? ""} onChange={(e) => det("game", e.target.value)} placeholder="Monster Hunter Wilds" /></label>
            <label className="gp-field"><span>Guide series</span><select value={d.details.series ?? ""} onChange={(e) => det("series", e.target.value || undefined)}><option value="">None</option>{guideSeries.map((s) => <option key={s.slug} value={s.slug}>{s.name}</option>)}</select></label>
          </>}
        </div>
      </div>
    </form>
  );
}
