import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { LayoutDashboard, PenSquare, LogOut, ArrowLeft, Loader2 } from "lucide-react";
import { useAdmin } from "@/hooks/use-admin";
import { supabase } from "@/lib/supabase";
import { useEffect, type ReactNode } from "react";
import { Brand } from "@/templates/gamerspinas/Shared";
import "@/templates/gamerspinas/admin.css";

export function AdminShell({ children, title, actions }: { children: ReactNode; title: string; actions?: ReactNode }) {
  const navigate = useNavigate();
  const { loading, user, isAdmin } = useAdmin();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => { if (!loading && !user) navigate({ to: "/auth" }); }, [loading, user, navigate]);
  const signOut = async () => { await supabase.auth.signOut(); navigate({ to: "/auth" }); };

  if (loading) return <div className="gp-page gp-admin gp-admin-center"><Loader2 className="gp-spin" /> Loading…</div>;
  if (!user) return null;
  if (!isAdmin) return (
    <div className="gp-page gp-admin gp-admin-center"><div className="gp-admin-card gp-admin-narrow">
      <h1 className="gp-display">NO ADMIN ACCESS</h1>
      <p>You're signed in as <strong>{user.email}</strong>, but this account isn't an admin yet. The site owner needs to grant admin access to this email before you can manage content.</p>
      <button className="gp-button" onClick={signOut}><LogOut size={16} /> Sign out</button>
    </div></div>
  );

  const nav = [
    { to: "/admin/dashboard" as const, label: "All content", icon: LayoutDashboard },
    { to: "/admin/content/new" as const, label: "New content", icon: PenSquare },
  ];
  return (
    <div className="gp-page gp-admin">
      <header className="gp-admin-bar"><div className="gp-admin-wrap gp-admin-bar-inner">
        <Link to="/" aria-label="GamersPinas home"><Brand /></Link><span className="gp-admin-tag">ADMIN</span>
        <nav>{nav.map(({ to, label, icon: Icon }) => <Link key={to} to={to} search={to === "/admin/content/new" ? { section: undefined } : undefined} className={pathname === to ? "is-active" : ""}><Icon size={15} /> {label}</Link>)}</nav>
        <div className="gp-admin-bar-end">
          <Link to="/" className="gp-admin-link"><ArrowLeft size={14} /> View site</Link>
          <span className="gp-admin-user">{user.email}</span>
          <button className="gp-admin-ghost" onClick={signOut}><LogOut size={14} /> Sign out</button>
        </div>
      </div></header>
      <main className="gp-admin-wrap gp-admin-main">
        <div className="gp-admin-head"><h1 className="gp-display">{title}</h1>{actions}</div>
        {children}
      </main>
    </div>
  );
}
