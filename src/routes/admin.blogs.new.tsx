import { createFileRoute } from "@tanstack/react-router";
import { AdminShell } from "@/components/AdminShell";
import { BlogEditor } from "@/components/BlogEditor";
import { useAdmin } from "@/hooks/use-admin";

export const Route = createFileRoute("/admin/blogs/new")({
  head: () => ({ meta: [{ title: "New Post — Upcount Online Admin" }] }),
  component: NewPostPage,
});

function NewPostPage() {
  const { user } = useAdmin();
  return (
    <AdminShell title="New post">
      {user && <BlogEditor userId={user.id} />}
    </AdminShell>
  );
}