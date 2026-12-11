import { useEffect, useRef, useState } from "react";

type Props = {
  to: number;
  suffix?: string;
  duration?: number;
  className?: string;
};

/**
 * Number that scrambles/ramps up to its target whenever it scrolls into view
 * (both scrolling down and back up re-trigger it).
 */
export function CountUp({ to, suffix = "", duration = 1400, className = "" }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const raf = useRef<number>(0);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(to);
      return;
    }

    const run = () => {
      cancelAnimationFrame(raf.current);
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / duration);
        if (p < 0.65) {
          // randomize phase — flickers numbers before settling
          setValue(Math.floor(Math.random() * to));
        } else {
          const e = 1 - Math.pow(1 - (p - 0.65) / 0.35, 3);
          setValue(Math.round(to * (0.55 + 0.45 * e)));
        }
        if (p < 1) raf.current = requestAnimationFrame(tick);
        else setValue(to);
      };
      raf.current = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) run();
        else {
          cancelAnimationFrame(raf.current);
          setValue(0);
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf.current);
    };
  }, [to, duration]);

  return (
    <span ref={ref} className={className} style={{ fontVariantNumeric: "tabular-nums" }}>
      {value}
      {suffix}
    </span>
  );
}
