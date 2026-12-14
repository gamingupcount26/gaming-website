import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";

/**
 * Scroll-linked banner motion: writes scroll progress (0 at the top, 1 once the
 * banner has scrolled away) to --gp-shift on each page banner. CSS slides the
 * words left and the artwork right from it, so scrolling back up reverses it.
 */
const HEROES = "section.gp-hero, section.gp-news-hero, section.gp-reviews-hero, section.gp-features-hero, section.gp-info-hero";

export function HeroScroll() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    if (pathname.startsWith("/admin")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      document.querySelectorAll<HTMLElement>(HEROES).forEach((hero) => {
        const span = Math.max(hero.offsetHeight, 1);
        const progress = Math.min(Math.max(window.scrollY / span, 0), 1);
        hero.style.setProperty("--gp-shift", progress.toFixed(3));
      });
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  return null;
}
