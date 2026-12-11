import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { AdminShell } from "@/components/AdminShell";
import { ContentEditor, emptyDraft } from "@/components/ContentEditor";
import { useAdmin } from "@/hooks/use-admin";
import { cmsSections, type CmsSection } from "@/core/cms";

export const Route = createFileRoute("/admin/content/new")({
  validateSearch: z.object({ section: z.string().optional().catch(undefined) }),
  head: () => ({ meta: [{ title: "New content — GamersPinas Admin" }, { name: "robots", content: "noindex" }] }),
  component: NewContentPage,
});

function NewContentPage() {
  const { user } = useAdmin();
  const { section } = Route.useSearch();
  const s = (cmsSections.some((x) => x.id === section) ? section : "news") as CmsSection;
  return <AdminShell title="NEW CONTENT">{user && <ContentEditor key={s} initial={emptyDraft(s)} userId={user.id} />}</AdminShell>;
}
