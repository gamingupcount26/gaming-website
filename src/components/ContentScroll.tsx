import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";

/**
 * Scroll-linked content motion: each content block and section heading slides
 * in sideways (alternating left and right) as it rises into view, and slides
 * back out when the visitor scrolls up. Uses the `translate` property so it
 * never fights the transform-based reveal and hover animations.
 */
const BLOCKS = "section, article, [class*='-card'], aside > *, footer > *";
const HEROES = ".gp-hero, .gp-news-hero, .gp-reviews-hero, .gp-features-hero, .gp-info-hero";
const SKIP = `${HEROES}, header, [role='dialog'], [data-no-reveal]`;

type Target = { el: HTMLElement; dir: 1 | -1 };

export function ContentScroll() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    if (pathname.startsWith("/admin") || pathname.startsWith("/auth")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let targets: Target[] = [];
    let frame = 0;
    let stale = true;

    const collect = () => {
      stale = false;
      const next = new Set<HTMLElement>();
      document.querySelectorAll<HTMLElement>(BLOCKS).forEach((el) => {
        if (el.closest(SKIP)) return;
        if (el.querySelector(BLOCKS)) return; // containers stay put; their inner blocks move
        next.add(el);
      });
      document.querySelectorAll<HTMLElement>("section h2, article h2").forEach((el) => {
        if (el.closest(SKIP)) return;
        let p = el.parentElement;
        while (p) { if (next.has(p)) return; p = p.parentElement; }
        next.add(el);
      });
      // Full-width blocks carry page backgrounds: leave them still and move what is inside them.
      const narrow = new Set<HTMLElement>();
      const split = (el: HTMLElement, depth: number) => {
        if (el.offsetWidth < window.innerWidth - 2 || depth > 2) { narrow.add(el); return; }
        Array.from(el.children).forEach((c) => { if (c instanceof HTMLElement) split(c, depth + 1); });
      };
      next.forEach((el) => split(el, 0));
      for (const t of targets) if (!narrow.has(t.el)) t.el.style.translate = "";
      targets = Array.from(narrow, (el) => {
        const siblings = el.parentElement ? Array.from(el.parentElement.children) : [];
        return { el, dir: siblings.indexOf(el) % 2 === 0 ? -1 : 1 } as Target;
      });
    };

    const update = () => {
      frame = 0;
      if (stale) collect();
      const vh = window.innerHeight;
      const span = vh * 0.4;
      const dist = window.innerWidth <= 640 ? 28 : 72;
      // Blocks near the end of the page can never rise far enough, so settle them as the page runs out.
      const left = document.documentElement.scrollHeight - vh - window.scrollY;
      const cap = Math.min(Math.max((left - 4) / span, 0), 1);
      const tops = targets.map((t) => t.el.getBoundingClientRect().top);
      targets.forEach((t, i) => {
        const top = tops[i] ?? 0;
        const raw = Math.min(Math.max((top - vh * 0.6) / span, 0), 1);
        const p = Math.min(raw, cap);
        const x = Math.round(p * dist * t.dir * 10) / 10;
        t.el.style.translate = x ? `${x}px 0` : "";
      });
    };

    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    const mo = new MutationObserver(() => { stale = true; onScroll(); });
    mo.observe(document.body, { childList: true, subtree: true });
    // Late images change the page height without a scroll; settle positions again.
    const ro = new ResizeObserver(onScroll);
    ro.observe(document.body);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
    return () => {
      if (frame) cancelAnimationFrame(frame);
      mo.disconnect();
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      for (const t of targets) t.el.style.translate = "";
    };
  }, [pathname]);

  return null;
}
