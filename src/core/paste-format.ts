import { marked } from "marked";

/** Body headings start at h2: the article title is the page's only h1. */
export function demoteHeadings(html: string): string {
  return html.replace(/<(\/?)h1(\s[^>]*)?>/gi, "<$1h2$2>");
}

/** True when plain pasted text is written in Markdown (what ChatGPT's copy button produces). */
export function looksLikeMarkdown(text: string): boolean {
  if (!text.trim()) return false;
  const strong = [/^\s{0,3}#{1,6}\s+\S/m, /\*\*[^*\n]+\*\*/, /__[^_\n]+__/, /\[[^\]\n]+\]\(https?:\/\/[^)\s]+\)/, /^\s*```/m, /^\s*>\s+\S/m, /^\s*\|.+\|\s*$/m];
  if (strong.some((r) => r.test(text))) return true;
  const listLines = text.split("\n").filter((l) => /^\s*([-*+]|\d+[.)])\s+\S/.test(l)).length;
  return listLines >= 2;
}

export function markdownToHtml(text: string): string {
  return demoteHeadings(marked.parse(text, { async: false, gfm: true }) as string);
}

/** An empty visual editor still emits an empty paragraph; store that as nothing. */
export function cleanBodyHtml(html: string): string {
  return /^(\s|<p>(\s|<br\s*\/?>)*<\/p>)*$/i.test(html) ? "" : html;
}
