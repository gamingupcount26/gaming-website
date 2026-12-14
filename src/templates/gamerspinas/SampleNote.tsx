import { useHydrated } from "@tanstack/react-router";

/** CMS rows load before hydration and may replace samples; reveal the applicable label only after both trees agree. */
export function SampleNote({ note, className = "gp-demo-note" }: { note: string; className?: string }) {
  const hydrated = useHydrated();
  return hydrated && note ? <p className={className}>{note}</p> : null;
}
