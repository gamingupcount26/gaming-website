import { test } from "node:test";
import assert from "node:assert/strict";
import { embedYoutubeLinks, youtubeEmbedUrl } from "../core/youtube";

test("YouTube watch, share, Shorts, live and embed links become privacy-enhanced players", () => {
  for (const url of ["https://www.youtube.com/watch?v=dQw4w9WgXcQ", "https://youtu.be/dQw4w9WgXcQ?si=share", "https://youtube.com/shorts/dQw4w9WgXcQ", "https://youtube.com/live/dQw4w9WgXcQ", "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ", "youtube.com/watch?v=dQw4w9WgXcQ"]) {
    assert.equal(youtubeEmbedUrl(url), "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ");
  }
});
test("YouTube start times survive conversion", () => {
  assert.match(youtubeEmbedUrl("https://youtu.be/dQw4w9WgXcQ?t=1m30s") ?? "", /\?start=90$/);
});
test("unrelated hosts, invalid IDs and dangerous URLs stay unembedded", () => {
  for (const url of ["https://youtube.com.evil.test/watch?v=dQw4w9WgXcQ", "javascript:alert(1)", "https://youtube.com/watch?v=bad", "https://example.com", "https://evil@youtube.com/watch?v=dQw4w9WgXcQ"]) assert.equal(youtubeEmbedUrl(url), undefined);
});
test("standalone plain and linked YouTube paragraphs become players, not prose links", () => {
  assert.ok(embedYoutubeLinks('<p>https://youtu.be/dQw4w9WgXcQ</p>').includes('<iframe src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ"'));
  assert.ok(embedYoutubeLinks('<p><a href="https://youtube.com/watch?v=dQw4w9WgXcQ&amp;t=90">Watch trailer</a></p>').includes('?start=90'));
  const prose = '<p>Watch <a href="https://youtu.be/dQw4w9WgXcQ">this trailer</a> for details.</p>';
  assert.equal(embedYoutubeLinks(prose), prose);
});