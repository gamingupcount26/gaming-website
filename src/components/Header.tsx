import { Link, useRouterState } from "@tanstack/react-router";
import { useState, useEffect, useRef } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { supabase } from "@/lib/supabase";
import logo from "@/assets/upcount-logo.png.asset.json";

export function Header() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUser(data.user));
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_e, session) => {
      setUser(session?.user ?? null);
    });
    return () => subscription.unsubscribe();
  }, []);

  const navLinks = [
    { label: "Home", to: "/" as const },
    { label: "Blog", to: "/blogs" as const },
    { label: "About", to: "/about" as const },
    { label: "Contact", to: "/contact" as const },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 w-full transition-colors duration-300 ${scrolled ? "border-b border-border bg-background/95 backdrop-blur" : "bg-transparent"}`}
    >
      <div className="mx-auto grid max-w-[1280px] grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-6 sm:px-8 lg:px-10">
        <Link to="/" aria-label="Upcount Online" className="flex min-w-0 items-center">
          <img src={logo.url} alt="Upcount Online" className="h-9 w-auto object-contain sm:h-10" />
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const active =
              pathname === link.to || (link.to === "/blogs" && pathname.startsWith("/blogs"));
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`text-[13px] font-medium uppercase tracking-[0.1em] transition-opacity hover:opacity-60 ${active ? "text-ink" : "text-ink/70"}`}
              >
                {link.label}
              </Link>
            );
          })}
          <a
            href={user ? "/admin/dashboard" : "https://app.upcount.online/auth"}
            className="inline-flex items-center gap-1 text-[13px] font-medium uppercase tracking-[0.1em] text-ink transition-opacity hover:opacity-60"
          >
            {user ? "Dashboard" : "Log in"} <ArrowUpRight className="h-4 w-4" />
          </a>
        </nav>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden justify-self-end rounded-md p-2 text-ink"
          aria-label="Menu"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden border-y border-border bg-background px-5 py-5">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMenuOpen(false)}
                className="text-sm font-medium uppercase tracking-[0.1em] text-ink"
              >
                {link.label}
              </Link>
            ))}
            <a
              href={user ? "/admin/dashboard" : "https://app.upcount.online/auth"}
              onClick={() => setMenuOpen(false)}
              className="text-sm font-medium uppercase tracking-[0.1em] text-ink"
            >
              {user ? "Dashboard" : "Log in"}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
