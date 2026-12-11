import { test } from "node:test";
import assert from "node:assert/strict";
import { ARTICLE_PROMPT_DELAY, isArticlePath, scheduleArticlePrompt } from "../core/article-prompt";

function withClock(check: (advance: (ms: number) => void) => void) {
  const originalSet = globalThis.setTimeout;
  const originalClear = globalThis.clearTimeout;
  let now = 0, id = 0;
  const timers = new Map<number, { at: number; show: () => void }>();
  globalThis.setTimeout = ((show: () => void, delay: number) => {
    timers.set(++id, { at: now + delay, show });
    return id;
  }) as unknown as typeof setTimeout;
  globalThis.clearTimeout = ((key: number) => timers.delete(key)) as unknown as typeof clearTimeout;
  try {
    check(ms => {
      now += ms;
      for (const [key, timer] of timers) if (timer.at <= now) { timers.delete(key); timer.show(); }
    });
  } finally { globalThis.setTimeout = originalSet; globalThis.clearTimeout = originalClear; }
}

test("all five article sections get a prompt, but listings and admin do not", () => {
  for (const section of ["news", "reviews", "features", "esports", "guides"]) {
    assert.equal(isArticlePath(`/${section}/an-article`), true);
    assert.equal(isArticlePath(`/${section}/an-article/`), true);
    assert.equal(isArticlePath(`/${section}`), false);
  }
  for (const path of ["/", "/auth", "/admin/dashboard", "/guides/series/valorant", "/esports/teams/bren"]) assert.equal(isArticlePath(path), false);
});

test("dismissal cannot suppress revisiting the same article or visiting another", () => withClock(advance => {
  let shown = 0;
  for (const path of ["/reviews/black-myth-wukong", "/reviews/black-myth-wukong", "/news/another-article"]) {
    const cancel = scheduleArticlePrompt(path, () => shown++);
    advance(ARTICLE_PROMPT_DELAY);
    cancel();
  }
  assert.equal(shown, 3);
}));

test("leaving before the delay cancels the old visit and listings never schedule a prompt", () => withClock(advance => {
  let shown = 0;
  scheduleArticlePrompt("/reviews/old", () => shown++)();
  scheduleArticlePrompt("/reviews", () => shown++);
  advance(ARTICLE_PROMPT_DELAY);
  assert.equal(shown, 0);
  scheduleArticlePrompt("/guides/new", () => shown++);
  advance(ARTICLE_PROMPT_DELAY - 1);
  assert.equal(shown, 0);
  advance(1);
  assert.equal(shown, 1);
}));
