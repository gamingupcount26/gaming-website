/** Only recognized YouTube hosts and real video-ID shapes can become embeds. */
export function youtubeEmbedUrl(value: string): string | undefined {
  try {
    const url = new URL(value.trim().replace(/^(?=(?:www\.|m\.)?(?:youtube\.com|youtu\.be)\/)/i, "https://"));
    if (!/^https?:$/.test(url.protocol) || url.username || url.password) return;
    const host = url.hostname.toLowerCase().replace(/^(www|m|music)\./, "");
    let id: string | null | undefined;
    if (host === "youtu.be") id = url.pathname.split("/")[1];
    else if (host === "youtube.com" || host === "youtube-nocookie.com") {
      id = url.pathname === "/watch" ? url.searchParams.get("v") : url.pathname.match(/^\/(?:embed|shorts|live)\/([\w-]+)\/?$/)?.[1];
    }
    if (!id || !/^[\w-]{11}$/.test(id)) return;
    const rawStart = url.searchParams.get("start") ?? url.searchParams.get("t") ?? "";
    const parts = rawStart.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/);
    const start = /^\d+$/.test(rawStart) ? Number(rawStart) : parts ? Number(parts[1] ?? 0) * 3600 + Number(parts[2] ?? 0) * 60 + Number(parts[3] ?? 0) : 0;
    return `https://www.youtube-nocookie.com/embed/${id}${Number.isSafeInteger(start) && start > 0 ? `?start=${start}` : ""}`;
  } catch { return; }
}

export function youtubePlayerHtml(src: string): string {
  return `<div data-youtube-video=""><iframe src="${src}" title="YouTube video player" loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>`;
}

/** Upgrade standalone video links without touching links within ordinary prose. */
export function embedYoutubeLinks(html: string): string {
  return html.replace(/<p(?:\s[^>]*)?>\s*(?:<a\b[^>]*href=["']([^"']+)["'][^>]*>[\s\S]*?<\/a>|([^<]+))\s*<\/p>/gi, (original: string, href: string | undefined, text: string | undefined) => {
    const src = youtubeEmbedUrl((href ?? text ?? "").replace(/&amp;/g, "&").trim());
    return src ? youtubePlayerHtml(src) : original;
  });
}