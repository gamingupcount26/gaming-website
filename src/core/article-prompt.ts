/** Each article visit gets a fresh prompt; no browser-stored dismissal state. */
export const ARTICLE_PROMPT_DELAY = 3000;

export function isArticlePath(pathname: string): boolean {
  return /^\/(news|reviews|features|esports|guides)\/[^/]+\/?$/.test(pathname);
}

export function scheduleArticlePrompt(pathname: string, show: () => void): () => void {
  if (!isArticlePath(pathname)) return () => {};
  const timer = setTimeout(show, ARTICLE_PROMPT_DELAY);
  return () => clearTimeout(timer);
}