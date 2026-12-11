import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { AdminShell } from "@/components/AdminShell";
import { BlogEditor, type BlogDraft } from "@/components/BlogEditor";
import { useAdmin } from "@/hooks/use-admin";
import { supabase } from "@/lib/supabase";
import { unpackBlogTheme } from "@/lib/blog-theme-storage";

export const Route = createFileRoute("/admin/blogs/$id")({
  head: () => ({ meta: [{ title: "Edit Post — Upcount Online Admin" }] }),
  component: EditPostPage,
});

function EditPostPage() {
  const { id } = Route.useParams();
  const { user } = useAdmin();
  const [draft, setDraft] = useState<BlogDraft | null>(null);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      const { data, error } = await supabase.from("blogs").select("*").eq("id", id).single();
      if (error) {
        setErr(error.message);
        return;
      }
      const storedTheme = unpackBlogTheme(data.tags);
      setDraft({
        id: data.id,
        title: data.title ?? "",
        slug: data.slug ?? "",
        excerpt: data.excerpt ?? "",
        content: data.content ?? "",
        featured_image: data.featured_image ?? "",
        gallery_images: data.gallery_images ?? [],
        category: data.category ?? "Operations",
        tags: storedTheme.visibleTags,
        city: data.city ?? "",
        region: data.region ?? "",
        store_name: data.store_name ?? "",
        address: data.address ?? "",
        phone: data.phone ?? "",
        website: data.website ?? "",
        opening_hours: data.opening_hours ?? "",
        meta_title: data.meta_title ?? "",
        meta_description: data.meta_description ?? "",
        is_featured: !!data.is_featured,
        status: (data.status ?? "draft") as "draft" | "published",
        author_name: (data as any).author_name ?? "",
        author_role: (data as any).author_role ?? "",
        author_avatar: (data as any).author_avatar ?? "",
        faqs: Array.isArray((data as any).faqs) ? (data as any).faqs : [],
        theme: (data as any).theme ?? storedTheme.theme,
        custom_css: (data as any).custom_css ?? storedTheme.customCss,
      });
    })();
  }, [id]);

  return (
    <AdminShell title="Edit post">
      {err && <p className="text-destructive">{err}</p>}
      {!draft ? (
        <p className="text-charcoal-light">Loading…</p>
      ) : (
        user && <BlogEditor initial={draft} userId={user.id} />
      )}
    </AdminShell>
  );
}
