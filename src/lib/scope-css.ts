/**
 * Rewrites a CSS string so every rule only applies inside `scopeSelector`.
 * Used by the editor's live preview so pasted CSS never leaks into the admin UI.
 *
 * - `:root`, `html`, `body` are rewritten to the scope container itself.
 * - Selectors already containing the scope class are left as-is (just prefixed
 *   with the container so they stay contained).
 * - `@media` / `@supports` / `@container` blocks are scoped recursively.
 * - `@keyframes`, `@font-face`, `@import` and other at-rules pass through.
 */
export function scopeCss(css: string, scopeSelector: string): string {
  if (!css || !css.trim()) return "";
  const stripped = css.replace(/\/\*[\s\S]*?\*\//g, "");
  return transform(stripped, scopeSelector);
}

function transform(css: string, scope: string): string {
  let out = "";
  let i = 0;
  while (i < css.length) {
    const braceIndex = css.indexOf("{", i);
    if (braceIndex === -1) {
      out += css.slice(i);
      break;
    }
    const prelude = css.slice(i, braceIndex).trim();
    const blockStart = braceIndex + 1;
    const blockEnd = findMatchingBrace(css, braceIndex);
    const body = css.slice(blockStart, blockEnd);

    if (prelude.startsWith("@")) {
      const name = prelude.slice(1).split(/[\s(]/)[0].toLowerCase();
      if (["media", "supports", "container", "layer", "scope"].includes(name)) {
        out += `${prelude}{${transform(body, scope)}}`;
      } else {
        out += `${prelude}{${body}}`;
      }
    } else {
      out += `${scopeSelectors(prelude, scope)}{${body}}`;
    }
    i = blockEnd + 1;
  }
  return out;
}

function findMatchingBrace(css: string, openIndex: number): number {
  let depth = 0;
  for (let i = openIndex; i < css.length; i++) {
    if (css[i] === "{") depth++;
    else if (css[i] === "}") {
      depth--;
      if (depth === 0) return i;
    }
  }
  return css.length;
}

function scopeSelectors(prelude: string, scope: string): string {
  return prelude
    .split(",")
    .map((raw) => {
      const sel = raw.trim();
      if (!sel) return sel;
      if (/^(:root|html|body)$/i.test(sel)) return scope;
      if (/^(:root|html|body)\b/i.test(sel))
        return `${scope}${sel.replace(/^(:root|html|body)/i, "")}`;
      return `${scope} ${sel}`;
    })
    .join(", ");
}
