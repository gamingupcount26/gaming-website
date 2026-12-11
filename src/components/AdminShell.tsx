import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { LayoutDashboard, PenSquare, LogOut, ArrowLeft, Palette } from "lucide-react";
import { useAdmin } from "@/hooks/use-admin";
import { supabase } from "@/lib/supabase";
import logo from "@/assets/upcount-logo.png.asset.json";
import { useEffect, type ReactNode } from "react";

export function AdminShell({ children, title }: { children: ReactNode; title: string }) {
  const navigate = useNavigate();
  const { loading, user, isAdmin } = useAdmin();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    if (loading) return;
    if (!user) navigate({ to: "/auth" });
  }, [loading, user, navigate]);

  if (loading) {
    return <div className="min-h-screen grid place-items-center bg-cream text-charcoal-light">Loading…</div>;
  }
  if (!user) return null;
  if (!isAdmin) {
    return (
      <div className="min-h-screen grid place-items-center bg-cream px-6 text-center">
        <div className="max-w-md">
          <h1 className="text-2xl font-bold text-ink">Not authorized</h1>
          <p className="mt-2 text-charcoal-light">Your account doesn&apos;t have admin access. Sign in with an admin email.</p>
          <button
            onClick={async () => { await supabase.auth.signOut(); navigate({ to: "/auth" }); }}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2 text-sm font-semibold text-cream"
          >
            <LogOut className="h-4 w-4" /> Sign out
          </button>
        </div>
      </div>
    );
  }

  const nav = [
    { to: "/admin/dashboard" as const, label: "Dashboard", icon: LayoutDashboard },
    { to: "/admin/blogs/new" as const, label: "New Post", icon: PenSquare },
    { to: "/admin/templates" as const, label: "Templates", icon: Palette },
  ];

  return (
      <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-30 border-b border-border bg-background/90 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-7xl items-center gap-4 px-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2 text-sm font-semibold tracking-tight text-ink">
            <img src={logo.url} alt="" className="h-7 w-7 object-contain" />
            Upcount Online
          </Link>
          <span className="text-[10px] font-medium tracking-[0.18em] text-charcoal-light">ADMIN</span>
          <nav className="hidden sm:flex items-center gap-1 ml-4">
            {nav.map(({ to, label, icon: Icon }) => {
              const active = pathname === to;
              return (
                <Link key={to} to={to} className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition ${active ? "bg-ink text-background" : "text-charcoal-light hover:bg-cream hover:text-ink"}`}>
                  <Icon className="h-3.5 w-3.5" /> {label}
                </Link>
              );
            })}
          </nav>
          <div className="ml-auto flex items-center gap-3">
            <Link to="/" className="hidden sm:inline-flex items-center gap-1 text-xs text-charcoal-light hover:text-ink">
              <ArrowLeft className="h-3 w-3" /> View site
            </Link>
            <button
              onClick={async () => { await supabase.auth.signOut(); navigate({ to: "/auth" }); }}
              className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1.5 text-xs font-medium text-ink hover:bg-cream"
            >
              <LogOut className="h-3 w-3" /> Sign out
            </button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
        <h1 className="text-3xl font-semibold tracking-tight text-ink mb-6">{title}</h1>
        {children}
      </main>
    </div>
  );
}