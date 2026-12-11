const THEME_PREFIX = "__upcount_theme:";
const CSS_PREFIX = "__upcount_css:";

function decode(value: string) {
  try {
    return decodeURIComponent(value);
  } catch {
    return "";
  }
}

export function unpackBlogTheme(tags: string[] | null | undefined) {
  let theme = "";
  let customCss = "";
  const visibleTags: string[] = [];

  for (const tag of tags ?? []) {
    if (tag.startsWith(THEME_PREFIX)) theme = decode(tag.slice(THEME_PREFIX.length));
    else if (tag.startsWith(CSS_PREFIX)) customCss = decode(tag.slice(CSS_PREFIX.length));
    else visibleTags.push(tag);
  }

  return { theme, customCss, visibleTags };
}

export function packBlogTheme(tags: string[], theme: string, customCss: string) {
  const { visibleTags } = unpackBlogTheme(tags);
  if (theme) visibleTags.push(`${THEME_PREFIX}${encodeURIComponent(theme)}`);
  if (customCss) visibleTags.push(`${CSS_PREFIX}${encodeURIComponent(customCss)}`);
  return visibleTags;
}
