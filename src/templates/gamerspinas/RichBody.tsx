import { useHydrated } from "@tanstack/react-router";

/** Article text: formatted HTML from the admin editor when there is any, plain paragraphs otherwise. */
export function RichBody({ html, paragraphs, intro }: { html?: string | undefined; paragraphs: string[]; intro?: boolean }) {
  const hydrated = useHydrated();
  const rich = hydrated ? html?.trim() : undefined;
  if (rich) return <>{intro && !/^<h\d/i.test(rich) && <h2>Introduction</h2>}<div className="gp-rich" dangerouslySetInnerHTML={{ __html: rich }} /></>;
  return <>{intro && <h2>Introduction</h2>}{paragraphs.map((p, i) => <p key={i}>{p}</p>)}</>;
}
