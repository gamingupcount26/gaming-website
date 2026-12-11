import { useRef, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import {
  Save,
  Loader2,
  Trash2,
  Upload,
  X,
  ImagePlus,
  Sparkles,
  Globe,
  FileText,
  Eye,
  EyeOff,
  User,
  Palette,
  ExternalLink,
  Code,
  Download,
  Plus,
  ChevronDown,
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import { packBlogTheme } from "@/lib/blog-theme-storage";
import { slugify, BUSINESS_CATEGORIES } from "@/lib/utils";
import { RichTextEditor } from "@/components/RichTextEditor";
import { ThemePreview } from "@/components/ThemePreview";
import { listTemplates } from "@/templates/registry";
import { siteConfig } from "@/config/site";
import type { Faq } from "@/components/FaqAccordion";

export type BlogDraft = {
  id?: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featured_image: string;
  gallery_images: string[];
  category: string;
  tags: string[];
  city: string;
  region: string;
  store_name: string;
  address: string;
  phone: string;
  website: string;
  opening_hours: string;
  meta_title: string;
  meta_description: string;
  is_featured: boolean;
  status: "draft" | "published";
  author_name: string;
  author_role: string;
  author_avatar: string;
  faqs: Faq[];
  /** Template id used to render this post. "" = site default. */
  theme: string;
  /** Raw CSS injected only on this post. */
  custom_css: string;
};

const empty: BlogDraft = {
  title: "",
  slug: "",
  excerpt: "",
  content: "",
  featured_image: "",
  gallery_images: [],
  category: "Operations",
  tags: [],
  city: "",
  region: "",
  store_name: "",
  address: "",
  phone: "",
  website: "",
  opening_hours: "",
  meta_title: "",
  meta_description: "",
  is_featured: false,
  status: "draft",
  author_name: "",
  author_role: "",
  author_avatar: "",
  faqs: [],
  theme: "",
  custom_css: "",
};

const SIGNED_URL_TTL = 60 * 60 * 24 * 365 * 100;

async function uploadToBucket(file: File): Promise<string> {
  const ext = file.name.split(".").pop() || "jpg";
  const path = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const { error: upErr } = await supabase.storage
    .from("blog-images")
    .upload(path, file, { cacheControl: "31536000", upsert: false });
  if (upErr) throw upErr;
  const { data, error } = await supabase.storage
    .from("blog-images")
    .createSignedUrl(path, SIGNED_URL_TTL);
  if (error || !data?.signedUrl) throw error ?? new Error("Failed to sign URL");
  return data.signedUrl;
}

export function BlogEditor({ initial, userId }: { initial?: BlogDraft; userId: string }) {
  const navigate = useNavigate();
  const [draft, setDraft] = useState<BlogDraft>({ ...empty, ...(initial ?? {}) });
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [uploadingHero, setUploadingHero] = useState(false);
  const [uploadingGallery, setUploadingGallery] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activePanel, setActivePanel] = useState<"publish" | "seo">("publish");
  const isEdit = !!draft.id;
  const heroInputRef = useRef<HTMLInputElement>(null);
  const galleryInputRef = useRef<HTMLInputElement>(null);
  const avatarInputRef = useRef<HTMLInputElement>(null);
  const faqSectionRef = useRef<HTMLElement>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const update = <K extends keyof BlogDraft>(k: K, v: BlogDraft[K]) =>
    setDraft((d) => ({ ...d, [k]: v }));

  function addFaq() {
    setDraft((current) => {
      const nextIndex = current.faqs.length;
      setOpenFaq(nextIndex);
      return { ...current, faqs: [...current.faqs, { question: "", answer: "" }] };
    });
    requestAnimationFrame(() =>
      faqSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }),
    );
  }

  function updateFaq(index: number, field: keyof Faq, value: string) {
    setDraft((current) => ({
      ...current,
      faqs: current.faqs.map((faq, faqIndex) =>
        faqIndex === index ? { ...faq, [field]: value } : faq,
      ),
    }));
  }

  function removeFaq(index: number) {
    setDraft((current) => ({
      ...current,
      faqs: current.faqs.filter((_, faqIndex) => faqIndex !== index),
    }));
    setOpenFaq(null);
  }

  async function handleHeroUpload(file: File) {
    setError(null);
    setUploadingHero(true);
    try {
      update("featured_image", await uploadToBucket(file));
    } catch (e: any) {
      setError(e.message ?? "Upload failed");
    } finally {
      setUploadingHero(false);
    }
  }

  async function handleGalleryUpload(files: FileList) {
    setError(null);
    setUploadingGallery(true);
    try {
      const urls: string[] = [];
      for (const f of Array.from(files)) urls.push(await uploadToBucket(f));
      update("gallery_images", [...draft.gallery_images, ...urls]);
    } catch (e: any) {
      setError(e.message ?? "Upload failed");
    } finally {
      setUploadingGallery(false);
    }
  }

  function removeGalleryImage(i: number) {
    update(
      "gallery_images",
      draft.gallery_images.filter((_, idx) => idx !== i),
    );
  }

  async function handleAvatarUpload(file: File) {
    setError(null);
    setUploadingAvatar(true);
    try {
      update("author_avatar", await uploadToBucket(file));
    } catch (e: any) {
      setError(e.message ?? "Upload failed");
    } finally {
      setUploadingAvatar(false);
    }
  }

  async function save(publish?: boolean) {
    setSaving(true);
    setError(null);
    const payload: any = {
      ...draft,
      slug: draft.slug || slugify(draft.title),
      theme: draft.theme || null,
      custom_css: draft.custom_css || null,
      status: publish ? "published" : draft.status,
      published_at: publish && !draft.id ? new Date().toISOString() : undefined,
      author_id: userId,
    };
    Object.keys(payload).forEach(
      (k) => (payload as any)[k] === undefined && delete (payload as any)[k],
    );

    let res;
    if (isEdit) {
      res = await (supabase.from("blogs") as any)
        .update(payload)
        .eq("id", draft.id)
        .select()
        .single();
    } else {
      res = await (supabase.from("blogs") as any).insert(payload).select().single();
    }

    // Older content databases may not expose the theme fields in their API cache.
    // Preserve them in reserved tags so custom themes still save and render.
    if (
      res.error?.message?.includes("schema cache") &&
      (res.error.message.includes("'theme'") || res.error.message.includes("'custom_css'"))
    ) {
      const compatiblePayload = { ...payload };
      delete compatiblePayload.theme;
      delete compatiblePayload.custom_css;
      compatiblePayload.tags = packBlogTheme(draft.tags, draft.theme, draft.custom_css);
      res = isEdit
        ? await (supabase.from("blogs") as any)
            .update(compatiblePayload)
            .eq("id", draft.id)
            .select()
            .single()
        : await (supabase.from("blogs") as any).insert(compatiblePayload).select().single();
    }

    setSaving(false);
    if (res.error) {
      setError(res.error.message);
      return;
    }
    navigate({ to: "/admin/dashboard" });
  }

  async function remove() {
    if (!draft.id || !confirm("Delete this post permanently?")) return;
    setDeleting(true);
    const { error } = await supabase.from("blogs").delete().eq("id", draft.id);
    setDeleting(false);
    if (error) {
      setError(error.message);
      return;
    }
    navigate({ to: "/admin/dashboard" });
  }

  return (
    <div className="space-y-8">
      {/* Top bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-border">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-ink">
            {isEdit ? "Edit article" : "New article"}
          </h1>
          <p className="text-sm text-charcoal-light mt-1">
            Craft business insights for Upcount Online.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => save(false)}
            disabled={saving || !draft.title}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-background px-5 py-2.5 text-sm font-medium text-ink hover:bg-muted disabled:opacity-50"
          >
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            Save draft
          </button>
          <button
            onClick={() => save(true)}
            disabled={saving || !draft.title}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-85 disabled:opacity-50"
          >
            {saving ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Sparkles className="h-4 w-4" />
            )}
            Publish
          </button>
          {isEdit && (
            <button
              onClick={remove}
              disabled={deleting}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-destructive/30 px-4 py-2.5 text-sm font-semibold text-destructive hover:bg-destructive/10 disabled:opacity-50"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Main content */}
        <div className="lg:col-span-8 space-y-8">
          <section className="space-y-5">
            <div>
              <label className="text-[11px] font-semibold uppercase tracking-[0.16em] text-charcoal-light">
                Article title
              </label>
              <input
                type="text"
                value={draft.title}
                onChange={(e) => {
                  update("title", e.target.value);
                  if (!isEdit) update("slug", slugify(e.target.value));
                }}
                placeholder="Enter a clear, compelling headline"
                className="mt-2 w-full border-0 border-b border-border bg-transparent px-0 py-2 text-3xl font-semibold tracking-tight text-ink placeholder:text-charcoal-light/40 focus:border-ink focus:outline-none focus:ring-0"
              />
            </div>

            <div>
              <label className="text-[11px] font-semibold uppercase tracking-[0.16em] text-charcoal-light">
                URL slug
              </label>
              <input
                type="text"
                value={draft.slug}
                onChange={(e) => update("slug", e.target.value)}
                placeholder="article-url-slug"
                className="mt-2 w-full rounded-lg border border-border bg-background px-3 py-2 font-mono text-sm text-ink focus:border-ink focus:outline-none"
              />
            </div>

            <div>
              <label className="text-[11px] font-semibold uppercase tracking-[0.16em] text-charcoal-light">
                Excerpt
              </label>
              <p className="text-xs text-charcoal-light mt-1 mb-2">
                A one-line summary used in cards and social previews.
              </p>
              <textarea
                rows={2}
                value={draft.excerpt}
                onChange={(e) => update("excerpt", e.target.value)}
                placeholder="Summarize the key takeaway in one or two sentences…"
                className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-ink focus:border-ink focus:outline-none resize-none"
              />
            </div>
          </section>

          <section>
            <div className="flex items-center justify-between mb-3">
              <label className="text-[11px] font-semibold uppercase tracking-[0.16em] text-charcoal-light">
                Body
              </label>
              <span className="text-xs text-charcoal-light">
                Format text, add colors, emojis, images and videos.
              </span>
            </div>
            <RichTextEditor
              value={draft.content}
              onChange={(v) => update("content", v)}
              onUploadImage={uploadToBucket}
              onUploadVideo={uploadToBucket}
              onAddFaq={addFaq}
            />
          </section>

          <section ref={faqSectionRef} className="space-y-3">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="text-sm font-semibold text-ink">Frequently asked questions</h3>
                <p className="mt-1 text-xs text-charcoal-light">
                  Add a question, then type its answer below.
                </p>
              </div>
              <button
                type="button"
                onClick={addFaq}
                className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-border bg-background px-3 py-2 text-sm font-medium text-ink hover:bg-muted"
              >
                <Plus className="h-4 w-4" /> Add FAQ
              </button>
            </div>

            {draft.faqs.length > 0 && (
              <div className="overflow-hidden border-y border-border bg-background">
                {draft.faqs.map((faq, index) => {
                  const isOpen = openFaq === index;
                  const answerId = `faq-editor-answer-${index}`;
                  return (
                    <div key={index} className="border-b border-border last:border-b-0">
                      <div className="flex min-h-14 items-center gap-2 px-3">
                        <input
                          type="text"
                          value={faq.question}
                          onChange={(event) => updateFaq(index, "question", event.target.value)}
                          onFocus={() => setOpenFaq(index)}
                          placeholder="Type your question"
                          aria-label={`FAQ ${index + 1} question`}
                          className="min-w-0 flex-1 bg-transparent py-4 text-sm font-semibold text-ink placeholder:text-charcoal-light/60 focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => setOpenFaq(isOpen ? null : index)}
                          aria-expanded={isOpen}
                          aria-controls={answerId}
                          aria-label={isOpen ? "Close answer" : "Open answer"}
                          className="grid h-9 w-9 shrink-0 place-items-center text-ink hover:bg-muted"
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`}
                          />
                        </button>
                      </div>
                      {isOpen && (
                        <div id={answerId} className="border-t border-border px-3 py-3">
                          <textarea
                            value={faq.answer}
                            onChange={(event) => updateFaq(index, "answer", event.target.value)}
                            placeholder="Type the answer"
                            aria-label={`FAQ ${index + 1} answer`}
                            rows={4}
                            className="w-full resize-y bg-transparent text-sm leading-relaxed text-ink placeholder:text-charcoal-light/60 focus:outline-none"
                          />
                          <div className="mt-2 flex justify-end">
                            <button
                              type="button"
                              onClick={() => removeFaq(index)}
                              className="inline-flex items-center gap-1.5 text-xs font-medium text-destructive"
                            >
                              <Trash2 className="h-3.5 w-3.5" /> Remove
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* Header image */}
          <section className="rounded-2xl border border-border bg-background p-6">
            <div className="flex items-center gap-2 mb-3">
              <FileText className="h-4 w-4 text-charcoal-light" />
              <h3 className="text-sm font-semibold text-ink">Header image</h3>
            </div>
            <p className="text-xs text-charcoal-light mb-4">
              Shown at the top of the article and in homepage cards.
            </p>
            <div className="rounded-xl border-2 border-dashed border-border bg-paper p-4">
              {draft.featured_image ? (
                <div className="relative">
                  <img
                    src={draft.featured_image}
                    alt=""
                    className="w-full aspect-video object-cover rounded-lg"
                  />
                  <button
                    type="button"
                    onClick={() => update("featured_image", "")}
                    className="absolute top-2 right-2 grid h-8 w-8 place-items-center rounded-full bg-ink text-background hover:bg-ink/80"
                    aria-label="Remove header image"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => heroInputRef.current?.click()}
                  disabled={uploadingHero}
                  className="flex w-full flex-col items-center justify-center gap-2 rounded-lg py-12 text-charcoal-light hover:bg-muted disabled:opacity-50"
                >
                  {uploadingHero ? (
                    <Loader2 className="h-6 w-6 animate-spin" />
                  ) : (
                    <Upload className="h-6 w-6" />
                  )}
                  <span className="text-sm font-semibold">
                    {uploadingHero ? "Uploading…" : "Upload header image"}
                  </span>
                  <span className="text-xs">PNG, JPG, or WEBP</span>
                </button>
              )}
              <input
                ref={heroInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => e.target.files?.[0] && handleHeroUpload(e.target.files[0])}
              />
            </div>
          </section>

          {/* Gallery */}
          <section className="rounded-2xl border border-border bg-background p-6">
            <div className="flex items-center gap-2 mb-3">
              <ImagePlus className="h-4 w-4 text-charcoal-light" />
              <h3 className="text-sm font-semibold text-ink">Inline gallery</h3>
            </div>
            <p className="text-xs text-charcoal-light mb-4">
              Extra visuals shown under the article body.
            </p>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
              {draft.gallery_images.map((url, i) => (
                <div
                  key={i}
                  className="group relative aspect-square overflow-hidden rounded-lg border border-border"
                >
                  <img src={url} alt={`Gallery ${i + 1}`} className="h-full w-full object-cover" />
                  <button
                    type="button"
                    onClick={() => removeGalleryImage(i)}
                    className="absolute top-1.5 right-1.5 grid h-7 w-7 place-items-center rounded-full bg-ink/80 text-background opacity-0 group-hover:opacity-100 transition-opacity"
                    aria-label="Remove image"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() => galleryInputRef.current?.click()}
                disabled={uploadingGallery}
                className="flex aspect-square flex-col items-center justify-center gap-1 rounded-lg border-2 border-dashed border-border bg-paper text-charcoal-light hover:bg-muted disabled:opacity-50"
              >
                {uploadingGallery ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  <ImagePlus className="h-5 w-5" />
                )}
                <span className="text-xs font-semibold">
                  {uploadingGallery ? "Uploading…" : "Add"}
                </span>
              </button>
              <input
                ref={galleryInputRef}
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={(e) => e.target.files && handleGalleryUpload(e.target.files)}
              />
            </div>
          </section>

          {/* Author (optional) */}
          <section className="rounded-2xl border border-border bg-background p-6">
            <div className="flex items-center gap-2 mb-1">
              <User className="h-4 w-4 text-charcoal-light" />
              <h3 className="text-sm font-semibold text-ink">Author</h3>
              <span className="ml-1 rounded-full bg-muted px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-charcoal-light">
                Optional
              </span>
            </div>
            <p className="text-xs text-charcoal-light mb-4">
              Shows a small author chip with photo, name and role on the article.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
              <div className="shrink-0">
                {draft.author_avatar ? (
                  <div className="relative h-20 w-20">
                    <img
                      src={draft.author_avatar}
                      alt=""
                      className="h-20 w-20 rounded-full object-cover border border-border"
                    />
                    <button
                      type="button"
                      onClick={() => update("author_avatar", "")}
                      className="absolute -top-1 -right-1 grid h-6 w-6 place-items-center rounded-full bg-ink text-background"
                      aria-label="Remove author photo"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => avatarInputRef.current?.click()}
                    disabled={uploadingAvatar}
                    className="grid h-20 w-20 place-items-center rounded-full border-2 border-dashed border-border bg-paper text-charcoal-light hover:bg-muted disabled:opacity-50"
                  >
                    {uploadingAvatar ? (
                      <Loader2 className="h-5 w-5 animate-spin" />
                    ) : (
                      <Upload className="h-5 w-5" />
                    )}
                  </button>
                )}
                <input
                  ref={avatarInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => e.target.files?.[0] && handleAvatarUpload(e.target.files[0])}
                />
              </div>
              <div className="flex-1 space-y-3">
                <div>
                  <label className="text-[11px] font-semibold uppercase tracking-[0.16em] text-charcoal-light">
                    Name
                  </label>
                  <input
                    type="text"
                    value={draft.author_name}
                    onChange={(e) => update("author_name", e.target.value)}
                    placeholder="Nicole Leite"
                    className="mt-2 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-ink focus:border-ink focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold uppercase tracking-[0.16em] text-charcoal-light">
                    Role / title
                  </label>
                  <input
                    type="text"
                    value={draft.author_role}
                    onChange={(e) => update("author_role", e.target.value)}
                    placeholder="Sr. Manager, DAI"
                    className="mt-2 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-ink focus:border-ink focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-6">
          {/* Status card */}
          <div className="rounded-2xl border border-border bg-background p-5 space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-border">
              <Sparkles className="h-4 w-4 text-charcoal-light" />
              <h3 className="text-sm font-semibold text-ink">Publishing</h3>
            </div>

            <div>
              <label className="text-[11px] font-semibold uppercase tracking-[0.16em] text-charcoal-light">
                Status
              </label>
              <div className="mt-2 flex rounded-lg border border-border bg-paper p-1">
                <button
                  type="button"
                  onClick={() => update("status", "draft")}
                  className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${draft.status === "draft" ? "bg-ink text-background" : "text-charcoal-light hover:text-ink"}`}
                >
                  <EyeOff className="h-3.5 w-3.5" /> Draft
                </button>
                <button
                  type="button"
                  onClick={() => update("status", "published")}
                  className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${draft.status === "published" ? "bg-ink text-background" : "text-charcoal-light hover:text-ink"}`}
                >
                  <Eye className="h-3.5 w-3.5" /> Published
                </button>
              </div>
            </div>

            <div>
              <label className="text-[11px] font-semibold uppercase tracking-[0.16em] text-charcoal-light">
                Category
              </label>
              <select
                value={draft.category}
                onChange={(e) => update("category", e.target.value)}
                className="mt-2 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-ink focus:border-ink focus:outline-none"
              >
                {BUSINESS_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-[11px] font-semibold uppercase tracking-[0.16em] text-charcoal-light">
                Tags
              </label>
              <input
                type="text"
                value={draft.tags.join(", ")}
                onChange={(e) =>
                  update(
                    "tags",
                    e.target.value
                      .split(",")
                      .map((s) => s.trim())
                      .filter(Boolean),
                  )
                }
                placeholder="finance, growth, tips"
                className="mt-2 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-ink focus:border-ink focus:outline-none"
              />
              <p className="text-[11px] text-charcoal-light mt-1.5">Separate tags with commas.</p>
            </div>

            <label className="flex items-center gap-3 rounded-lg border border-border bg-paper p-3 cursor-pointer hover:bg-muted transition-colors">
              <input
                type="checkbox"
                checked={draft.is_featured}
                onChange={(e) => update("is_featured", e.target.checked)}
                className="h-4 w-4 rounded border-border"
              />
              <div>
                <span className="text-sm font-medium text-ink">Feature this article</span>
                <p className="text-[11px] text-charcoal-light">Eligible for homepage spotlight.</p>
              </div>
            </label>
          </div>

          {/* Theme card */}
          <div className="rounded-2xl border border-border bg-background p-5 space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-border">
              <Palette className="h-4 w-4 text-charcoal-light" />
              <h3 className="text-sm font-semibold text-ink">Theme</h3>
            </div>
            <p className="text-xs text-charcoal-light">
              Choose how this single post looks. Other posts are not affected.
            </p>

            <div className="space-y-2">
              <label
                htmlFor="post-theme"
                className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-charcoal-light"
              >
                Theme
              </label>
              <select
                id="post-theme"
                value={draft.theme}
                onChange={(e) => update("theme", e.target.value)}
                className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm text-ink"
              >
                <option value="">Site default ({siteConfig.template})</option>
                {listTemplates().map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name}
                  </option>
                ))}
              </select>
              <p className="text-[11px] text-charcoal-light">
                {draft.theme
                  ? listTemplates().find((t) => t.id === draft.theme)?.description
                  : "Follows the site-wide theme."}
              </p>
            </div>

            {/* Live preview of the selected theme */}
            <div>
              <div className="mb-2 flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-charcoal-light">
                  Live preview
                </span>
                {draft.slug && (
                  <a
                    href={`/blogs/${draft.slug}${draft.theme ? `?template=${draft.theme}` : ""}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-ink underline"
                  >
                    <ExternalLink className="h-3 w-3" /> Open full page
                  </a>
                )}
              </div>
              <ThemePreview
                draft={{
                  themeId: draft.theme,
                  title: draft.title,
                  excerpt: draft.excerpt,
                  content: draft.content,
                  featured_image: draft.featured_image,
                  category: draft.category,
                  tags: draft.tags,
                  author_name: draft.author_name,
                  author_role: draft.author_role,
                  author_avatar: draft.author_avatar,
                  faqs: draft.faqs,
                  custom_css: draft.custom_css,
                }}
              />
            </div>
          </div>

          {/* Custom CSS card */}
          <div className="rounded-2xl border border-border bg-background p-5 space-y-3">
            <div className="flex items-center gap-2 pb-3 border-b border-border">
              <Code className="h-4 w-4 text-charcoal-light" />
              <h3 className="text-sm font-semibold text-ink">Customize (CSS)</h3>
            </div>
            <p className="text-xs text-charcoal-light">
              Paste CSS (e.g. generated with ChatGPT) to restyle this post only. It renders in the
              <strong className="font-semibold text-ink"> live preview above</strong> and on the
              published page — never on this editor. Scope rules with{" "}
              <code className="rounded bg-muted px-1 py-0.5">.post-custom-theme</code>, e.g.{" "}
              <code className="rounded bg-muted px-1 py-0.5">
                .post-custom-theme h1 &#123; color: teal; &#125;
              </code>
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <a
                href="/blog-base.css"
                download="blog-base.css"
                className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-medium text-ink hover:bg-muted"
              >
                <Download className="h-3 w-3" /> Download base CSS
              </a>
              <button
                type="button"
                onClick={async () => {
                  try {
                    const res = await fetch("/blog-base.css");
                    update("custom_css", await res.text());
                  } catch {
                    /* ignore */
                  }
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-medium text-ink hover:bg-muted"
              >
                Load base CSS into editor
              </button>
            </div>
            <textarea
              rows={10}
              spellCheck={false}
              value={draft.custom_css}
              onChange={(e) => update("custom_css", e.target.value)}
              placeholder={
                ".post-custom-theme h1 { letter-spacing: -0.04em; }\n.post-custom-theme .prose-editor { font-size: 1.1rem; }"
              }
              className="w-full rounded-lg border border-border bg-muted/40 px-3 py-2 font-mono text-xs leading-relaxed text-ink focus:border-ink focus:outline-none"
            />
            {draft.custom_css && (
              <button
                type="button"
                onClick={() => update("custom_css", "")}
                className="text-xs font-medium text-destructive underline"
              >
                Clear custom CSS
              </button>
            )}
          </div>

          {/* SEO card */}
          <div className="rounded-2xl border border-border bg-background p-5 space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-border">
              <Globe className="h-4 w-4 text-charcoal-light" />
              <h3 className="text-sm font-semibold text-ink">SEO</h3>
            </div>
            <div>
              <label className="text-[11px] font-semibold uppercase tracking-[0.16em] text-charcoal-light">
                SEO title
              </label>
              <input
                type="text"
                value={draft.meta_title}
                onChange={(e) => update("meta_title", e.target.value)}
                placeholder="Leave blank to use article title"
                className="mt-2 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-ink focus:border-ink focus:outline-none"
              />
            </div>
            <div>
              <label className="text-[11px] font-semibold uppercase tracking-[0.16em] text-charcoal-light">
                SEO description
              </label>
              <textarea
                rows={3}
                value={draft.meta_description}
                onChange={(e) => update("meta_description", e.target.value)}
                placeholder="Short description for search results"
                className="mt-2 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-ink focus:border-ink focus:outline-none resize-none"
              />
            </div>
          </div>

          {error && (
            <div className="rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive">
              {error}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
