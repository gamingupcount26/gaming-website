import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";

/**
 * Global scroll motion. Sections and cards fade/slide in once when they first
 * enter the viewport (never fade back out), with a small stagger between
 * sibling cards. Opt out with data-no-reveal.
 */
const SELECTOR =
  "section, article, [class*='-card'], aside > *, footer > *";

export function AutoReveal() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (pathname.startsWith("/admin")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("rv-in");
          io.unobserve(e.target);
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -5% 0px" },
    );

    function apply() {
      document.querySelectorAll<HTMLElement>(SELECTOR).forEach((el) => {
        if (el.classList.contains("rv")) return;
        if (el.closest("[data-no-reveal]")) return;
        if (el.parentElement?.closest(".rv:not(section)")) return; // avoid nested double motion
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) return; // already on screen: leave as is
        const siblings = el.parentElement ? Array.from(el.parentElement.children) : [];
        const i = Math.max(0, siblings.indexOf(el)) % 6;
        el.style.setProperty("--rv-delay", `${i * 70}ms`);
        el.classList.add("rv");
        io.observe(el);
      });
    }

    // Fast jumps (anchor links, End key) can skip past elements; reveal anything above the fold.
    const onScroll = () => {
      document.querySelectorAll<HTMLElement>(".rv:not(.rv-in)").forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight) {
          el.classList.add("rv-in");
          io.unobserve(el);
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    const raf = requestAnimationFrame(apply);
    const mo = new MutationObserver(() => apply());
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      mo.disconnect();
      io.disconnect();
    };
  }, [pathname]);

  return null;
}
