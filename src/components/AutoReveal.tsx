import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";

/**
 * Global scroll-driven motion. Finds the top-level blocks of every page
 * (siblings of the site header/footer, plus any <section>) and animates them
 * in when they enter the viewport and back out when they leave — so both
 * scrolling down and scrolling up feel alive.
 *
 * Opt out on an element with data-no-reveal.
 */
export function AutoReveal() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (pathname.startsWith("/blogs") || pathname.startsWith("/reviews") || pathname.startsWith("/features") || pathname.startsWith("/esports") || pathname.startsWith("/guides") || pathname.startsWith("/admin/blogs")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observed = new WeakSet<Element>();

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target as HTMLElement;
          if (entry.isIntersecting) {
            el.style.opacity = "1";
            el.style.transform = "none";
          } else {
            const below = entry.boundingClientRect.top > 0;
            el.style.opacity = "0";
            el.style.transform = `translate3d(0, ${below ? 28 : -16}px, 0) scale(0.99)`;
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
    );

    function collect(): HTMLElement[] {
      const targets = new Set<HTMLElement>();

      // Top-level page blocks: siblings of the site header
      const header = document.querySelector("header");
      const root = header?.parentElement;
      if (root) {
        for (const child of Array.from(root.children)) {
          const tag = child.tagName;
          if (tag === "HEADER" || tag === "FOOTER" || tag === "SCRIPT" || tag === "STYLE") continue;
          targets.add(child as HTMLElement);
        }
      }

      // Any section anywhere (nested pages, admin shells, etc.)
      document.querySelectorAll("section").forEach((s) => targets.add(s as HTMLElement));

      return Array.from(targets).filter((el) => {
        if (el.hasAttribute("data-no-reveal")) return false;
        if (el.closest("[data-no-reveal]") && el.closest("[data-no-reveal]") !== el) return false;
        // don't animate a block that itself contains another animated block's ancestor chain issues
        return true;
      });
    }

    function apply() {
      for (const el of collect()) {
        if (observed.has(el)) continue;
        observed.add(el);
        el.style.transition =
          "opacity 700ms cubic-bezier(0.22,1,0.36,1), transform 800ms cubic-bezier(0.22,1,0.36,1)";
        el.style.willChange = "opacity, transform";
        const rect = el.getBoundingClientRect();
        const visible = rect.top < window.innerHeight * 0.94 && rect.bottom > 0;
        if (!visible) {
          el.style.opacity = "0";
          el.style.transform = "translate3d(0, 28px, 0) scale(0.99)";
        }
        io.observe(el);
      }
    }

    const raf = requestAnimationFrame(apply);
    const mo = new MutationObserver(() => apply());
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(raf);
      mo.disconnect();
      io.disconnect();
    };
  }, [pathname]);

  return null;
}
