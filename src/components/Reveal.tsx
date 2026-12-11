import { useEffect, useRef, useState, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** distance in px the element travels into place */
  distance?: number;
  as?: "div" | "section";
};

/**
 * Scroll-driven reveal. Animates in when the element enters the viewport and
 * animates back out when it leaves, so both scroll-down and scroll-up move.
 */
export function Reveal({ children, className = "", delay = 0, distance = 28, as = "div" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"below" | "in" | "above">("below");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setState("in");
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setState("in");
        else setState(entry.boundingClientRect.top > 0 ? "below" : "above");
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const offset = state === "in" ? 0 : state === "below" ? distance : -distance * 0.6;
  const Tag = as as any;

  return (
    <Tag
      ref={ref}
      data-no-reveal=""
      className={className}
      style={{
        opacity: state === "in" ? 1 : 0,
        transform: `translate3d(0, ${offset}px, 0) scale(${state === "in" ? 1 : 0.985})`,
        transition: `opacity 700ms cubic-bezier(0.22,1,0.36,1) ${delay}ms, transform 800ms cubic-bezier(0.22,1,0.36,1) ${delay}ms`,
        willChange: "opacity, transform",
      }}
    >
      {children}
    </Tag>
  );
}
