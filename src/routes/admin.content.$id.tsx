import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { AdminShell } from "@/components/AdminShell";
import { ContentEditor, rowToDraft, type Draft } from "@/components/ContentEditor";
import { useAdmin } from "@/hooks/use-admin";
import { supabase, contentDb } from "@/lib/supabase";
import type { CmsRow } from "@/core/cms";

export const Route = createFileRoute("/admin/content/$id")({
  head: () => ({ meta: [{ title: "Edit content — GamersPinas Admin" }, { name: "robots", content: "noindex" }] }),
  component: EditContentPage,
});

function EditContentPage() {
  const { id } = Route.useParams();
  const { user, isAdmin } = useAdmin();
  const [draft, setDraft] = useState<Draft | null>(null);
  const [err, setErr] = useState("");
  useEffect(() => {
    if (!isAdmin) return;
    contentDb.from("blogs").select("*").eq("id", id).maybeSingle().then(({ data, error }) => {
      if (error) setErr(error.message); else if (!data) setErr("This post doesn't exist or was deleted."); else setDraft(rowToDraft(data as unknown as CmsRow));
    });
  }, [id, isAdmin]);
  return <AdminShell title="EDIT CONTENT">
    {err ? <p className="gp-admin-alert">{err} <Link to="/admin/dashboard">Back to all content</Link></p>
      : draft && user ? <ContentEditor key={draft.id} initial={draft} userId={user.id} /> : <p>Loading…</p>}
  </AdminShell>;
}
