import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { filterSamplePosts, isSamplePost, samplePosts } from "../core/gaming-samples";
import { normalizeNewsletterEmail } from "../lib/newsletter";
describe("Gaming editorial rules", () => {
 test("sample articles are identified rather than presented as verified news", () => { assert.ok(samplePosts.every(isSamplePost)); assert.ok(samplePosts.every(p=>p.content?.includes("not a verified news report"))); });
 test("category filters only return the selected category", () => { const posts=filterSamplePosts("", "Esports"); assert.ok(posts.length>0); assert.ok(posts.every(p=>p.category === "Esports")); });
 test("search matches article data", () => { assert.deepEqual(filterSamplePosts("console").map(p=>p.slug),["demo-3"]); assert.deepEqual(filterSamplePosts("not-a-game-query"),[]); });
 test("newsletter email is normalized and invalid addresses are rejected", () => { assert.equal(normalizeNewsletterEmail(" Player@Example.com "),"player@example.com"); assert.throws(()=>normalizeNewsletterEmail("player")); });
});
