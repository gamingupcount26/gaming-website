import { createFileRoute, Link } from "@tanstack/react-router";
import { AdminShell } from "@/components/AdminShell";
import { useAdmin } from "@/hooks/use-admin";
import { listTemplates } from "@/templates/registry";
import { siteConfig } from "@/config/site";

export const Route = createFileRoute("/admin/templates")({
  head: () => ({ meta: [{ title: "Templates — Upcount Online Admin" }] }),
  component: TemplatesPage,
});

function TemplatesPage() {
  useAdmin();
  const templates = listTemplates();

  return (
    <AdminShell title="Templates">
      <p className="max-w-2xl text-sm text-muted-foreground">
        The active template is set in <code className="rounded bg-muted px-1.5 py-0.5">src/config/site.ts</code> (
        <strong>{siteConfig.template}</strong>). Use the preview links below to see any template against real content
        without changing the live site — they append <code className="rounded bg-muted px-1.5 py-0.5">?template=</code>{" "}
        to the URL.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {templates.map((t) => (
          <div key={t.id} className="rounded-xl border border-border p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-foreground">{t.name}</h2>
              {t.id === siteConfig.template && (
                <span className="rounded-full bg-foreground px-2.5 py-1 text-[11px] font-medium text-background">Active</span>
              )}
            </div>
            <p className="mt-2 text-sm text-muted-foreground">{t.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a href={`/?template=${t.id}`} target="_blank" rel="noopener noreferrer" className="rounded-full border border-border px-4 py-2 text-xs font-medium text-foreground hover:bg-muted">
                Preview home
              </a>
              <a href={`/blogs?template=${t.id}`} target="_blank" rel="noopener noreferrer" className="rounded-full border border-border px-4 py-2 text-xs font-medium text-foreground hover:bg-muted">
                Preview blog
              </a>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-8 text-sm text-muted-foreground">
        See <code className="rounded bg-muted px-1.5 py-0.5">TEMPLATES.md</code> for how to build and register a new
        template. <Link to="/admin/dashboard" className="underline">Back to dashboard</Link>
      </p>
    </AdminShell>
  );
}
