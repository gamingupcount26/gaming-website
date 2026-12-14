import { discoverNews, platformsForPost, paginationItems } from "../core/news-discovery";
import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { filterSamplePosts, isSamplePost, samplePosts } from "../core/gaming-samples";
import { normalizeNewsletterEmail } from "../lib/newsletter";
describe("Gaming editorial rules", () => {
 test("sample articles are identified rather than presented as verified news", () => { assert.ok(samplePosts.every(isSamplePost)); assert.ok(samplePosts.every(p=>p.content?.includes("not a verified news report"))); });
 test("category filters only return the selected category", () => { const posts=filterSamplePosts("", "Esports"); assert.ok(posts.length>0); assert.ok(posts.every(p=>p.category === "Esports")); });
 test("search matches article data", () => { assert.ok(filterSamplePosts("console").some(p=>p.slug === "demo-3")); assert.ok(filterSamplePosts("console").every(p=>`${p.title} ${p.excerpt}`.toLowerCase().includes("console"))); assert.deepEqual(filterSamplePosts("not-a-game-query"),[]); });
 test("newsletter email is normalized and invalid addresses are rejected", () => { assert.equal(normalizeNewsletterEmail(" Player@Example.com "),"player@example.com"); assert.throws(()=>normalizeNewsletterEmail("player")); });
});

describe('News discovery', () => {
 test('multiple categories use OR and combine with platforms using AND', () => {
  const result = discoverNews(samplePosts,{categories:['Esports','Updates'],platforms:['Mobile']});
  assert.ok(result.total>0);assert.ok(result.all.every(p=>['Esports','Updates'].includes(p.category)&&p.platforms?.includes('Mobile')));
 });
 test('multiple platforms use OR',()=>{const result=discoverNews(samplePosts,{platforms:['Xbox','Mobile']});assert.ok(result.all.some(p=>p.platforms?.includes('Xbox')));assert.ok(result.all.some(p=>p.platforms?.includes('Mobile')));assert.ok(result.all.every(p=>p.platforms?.some(v=>['Xbox','Mobile'].includes(v))));});
 test('oldest and latest sort by publication date',()=>{assert.equal(discoverNews(samplePosts,{sort:'latest'}).posts[0]?.id,'demo-1');assert.equal(discoverNews(samplePosts,{sort:'oldest'}).posts[0]?.id,'demo-20');});
 test('popular sorts by recorded view count',()=>{const result=discoverNews(samplePosts,{sort:'popular'});assert.equal(result.posts[0]?.views,Math.max(...samplePosts.map(p=>p.views??0)));});
 test('pagination changes stories and clamps invalid pages',()=>{const a=discoverNews(samplePosts,{page:1}),b=discoverNews(samplePosts,{page:2});assert.equal(a.posts.length,6);assert.equal(b.posts.length,6);assert.ok(b.posts.every(p=>!a.posts.some(v=>v.id===p.id)));assert.equal(discoverNews(samplePosts,{page:900}).page,4);assert.equal(discoverNews(samplePosts,{page:-9}).page,1);});
 test('search with no matches returns an empty page',()=>{assert.equal(discoverNews(samplePosts,{q:'no-such-story'}).total,0);});
 test('CMS platform tags are supported without invented platform assignments',()=>{assert.deepEqual(platformsForPost({...samplePosts[0]!,platforms:undefined,tags:['PC','Sample content']}),['PC']);assert.deepEqual(platformsForPost({...samplePosts[0]!,platforms:undefined,tags:[]}),[]);});
 test('long pagination has real ellipsis and endpoints',()=>{assert.deepEqual(paginationItems(6,12),[1,'…',5,6,7,'…',12]);});
});

import { discoverReviews, reviews, scoreLabel } from "../core/reviews";
describe("Reviews", () => {
 test("score labels follow the scoring guide", () => { assert.equal(scoreLabel(10),"Masterpiece"); assert.equal(scoreLabel(9.5),"Masterpiece"); assert.equal(scoreLabel(9.4),"Outstanding"); assert.equal(scoreLabel(9.0),"Outstanding"); assert.equal(scoreLabel(8.9),"Great"); assert.equal(scoreLabel(8.0),"Great"); assert.equal(scoreLabel(7.0),"Good"); assert.equal(scoreLabel(6.0),"Fair"); assert.equal(scoreLabel(5.9),"Not Recommended"); });
 test("category filter returns only that category", () => { const r=discoverReviews(reviews,{category:"Peripherals"}); assert.ok(r.total>0); assert.ok(r.all.every(x=>x.category==="Peripherals")); });
 test("minimum score filter", () => { const r=discoverReviews(reviews,{min:9}); assert.ok(r.total>0); assert.ok(r.all.every(x=>x.score>=9)); });
 test("highest and lowest rated sorting", () => { assert.equal(discoverReviews(reviews,{sort:"highest"}).reviews[0]?.score,Math.max(...reviews.map(r=>r.score))); assert.equal(discoverReviews(reviews,{sort:"lowest"}).reviews[0]?.score,Math.min(...reviews.map(r=>r.score))); });
 test("pagination shows six per page and changes results", () => { const a=discoverReviews(reviews,{page:1}),b=discoverReviews(reviews,{page:2}); assert.equal(a.reviews.length,6); assert.ok(b.reviews.length>0); assert.notEqual(a.reviews[0]?.id,b.reviews[0]?.id); });
});

import { discoverFeatures, features } from "../core/features";
describe("Features", () => {
 test("category filter returns only that category", () => { const r=discoverFeatures(features,{category:"Opinion"}); assert.ok(r.total>0); assert.ok(r.all.every(f=>f.category==="Opinion")); });
 test("latest, oldest and popular sorting", () => { const ts=features.map(f=>Date.parse(f.publishedAt)); assert.equal(Date.parse(discoverFeatures(features,{sort:"latest"}).items[0]!.publishedAt),Math.max(...ts)); assert.equal(Date.parse(discoverFeatures(features,{sort:"oldest"}).items[0]!.publishedAt),Math.min(...ts)); assert.equal(discoverFeatures(features,{sort:"popular"}).items[0]!.views,Math.max(...features.map(f=>f.views))); });
 test("five stories per page and pages differ", () => { const a=discoverFeatures(features,{page:1}),b=discoverFeatures(features,{page:2}); assert.equal(a.items.length,5); assert.notEqual(a.items[0]?.id,b.items[0]?.id); });
 test("search matches title or excerpt", () => { const r=discoverFeatures(features,{q:"esports"}); assert.ok(r.total>0); assert.ok(r.all.every(f=>`${f.title} ${f.excerpt} ${f.category}`.toLowerCase().includes("esports"))); });
});

import { discoverEsports, esportsArticles, matchesFor, rankedTeams } from "../core/esports";
describe("Esports", () => {
  test("filters by category and region together", () => { const r=discoverEsports(esportsArticles,{category:"Tournaments",region:"International"}); assert.ok(r.total>0); assert.ok(r.all.every(a=>a.category==="Tournaments"&&a.region==="International")); });
  test("pages five at a time without overlap", () => { const a=discoverEsports(esportsArticles,{page:1}),b=discoverEsports(esportsArticles,{page:2}); assert.equal(a.items.length,5); assert.ok(!b.items.some(x=>a.items.includes(x))); });
  test("searches by game", () => { const r=discoverEsports(esportsArticles,{q:"valorant"}); assert.ok(r.total>0); assert.ok(r.all.every(a=>a.game==="Valorant")); });
  test("ranks five PH teams and filters matches by region", () => { assert.deepEqual(rankedTeams().map(t=>t.ranking),[1,2,3,4,5]); assert.ok(matchesFor("Southeast Asia").every(m=>m.region==="Southeast Asia")); });
});

import { discoverGuides, guides, guidesInSeries } from "../core/guides";
describe("Guides", () => {
  test("category filter", () => { const r=discoverGuides(guides,{category:"Builds"}); assert.ok(r.total>0); assert.ok(r.all.every(g=>g.category==="Builds")); });
  test("popular sorts by likes, viewed by views, oldest by date", () => {
    assert.equal(discoverGuides(guides,{sort:"popular"}).items[0]!.likes,Math.max(...guides.map(g=>g.likes)));
    assert.equal(discoverGuides(guides,{sort:"viewed"}).items[0]!.views,Math.max(...guides.map(g=>g.views)));
    assert.equal(Date.parse(discoverGuides(guides,{sort:"oldest"}).items[0]!.publishedAt),Math.min(...guides.map(g=>Date.parse(g.publishedAt))));
  });
  test("five per page, pages differ", () => { const a=discoverGuides(guides,{page:1}),b=discoverGuides(guides,{page:2}); assert.equal(a.items.length,5); assert.ok(!b.items.some(x=>a.items.includes(x))); });
  test("series groups guides", () => { assert.ok(guidesInSeries("valorant").length>0); assert.ok(guidesInSeries("valorant").every(g=>g.series==="valorant")); });
});

import { searchSite } from "../core/site-search";
describe("Site search", () => {
  test("finds the Black Myth review across sections", () => {
    const hits = searchSite("black myth", []);
    assert.ok(hits.some((h) => h.section === "Reviews" && /black myth/i.test(h.title)));
  });
  test("requires every word and ignores case", () => {
    assert.equal(searchSite("BLACK zzzqqq", []).length, 0);
    assert.ok(searchSite("valorant", []).some((h) => h.section === "Guides"));
  });
});

import { textToHtml, htmlToText, htmlToParagraphs, toReview, toFeature, toEsports, toGuide, type CmsRow } from "../core/cms";
describe("Admin content", () => {
  test("editor text round-trips paragraphs, headings and images", () => {
    const text = "First para\n\n## Heading\n\n![Boss](https://x.co/a.png)\n\nLast <b>";
    assert.equal(htmlToText(textToHtml(text)), text);
    assert.deepEqual(htmlToParagraphs(textToHtml("A\n\nB")), ["A", "B"]);
  });
  test("a published review row maps its score, pros and cons", () => {
    const r = toReview({ id: "1", section: "reviews", title: "T", slug: "t", excerpt: "e", content: "<p>x</p>", featured_image: null, category: "Games", tags: [], status: "published", is_featured: true, view_count: 3, author_name: null, published_at: "2026-01-01T00:00:00Z", created_at: null, updated_at: null, details: { score: 8.5, pros: ["a"], cons: ["b"], platform: "PC" } } as CmsRow);
    assert.equal(r.score, 8.5); assert.deepEqual(r.pros, ["a"]); assert.equal(r.platform, "PC"); assert.equal(r.featured, true);
  });
  test("legacy default authors use current SavePHoint desks and custom authors stay intact", () => {
    const row = { id: "1", section: "reviews", title: "T", slug: "t", excerpt: "e", content: "<p>x</p>", featured_image: null, category: "Games", tags: [], status: "published", is_featured: false, view_count: 0, author_name: "GamersPinas Staff", published_at: "2026-01-01T00:00:00Z", created_at: null, updated_at: null, details: {} } as CmsRow;
    assert.equal(toReview({ ...row, section: "reviews" }).author, "SavePHoint Staff");
    assert.equal(toFeature({ ...row, section: "features" }).author, "SavePHoint Staff");
    assert.equal(toEsports({ ...row, section: "esports" }).author, "SavePHoint Esports Desk");
    assert.equal(toGuide({ ...row, section: "guides" }).author, "SavePHoint Guides Team");
    assert.equal(toReview({ ...row, section: "reviews", author_name: "Juan Dela Cruz" }).author, "Juan Dela Cruz");
    const renamed = toReview({ ...row, section: "reviews", content: "<p>GamersPinas sample</p>" });
    assert.deepEqual(renamed.content, ["SavePHoint sample"]); assert.equal(renamed.contentHtml, "<p>SavePHoint sample</p>");
  });
});

import { looksLikeMarkdown, markdownToHtml, cleanBodyHtml } from "../core/paste-format";
describe("Pasted article text", () => {
  test("ChatGPT markdown becomes real headings, bold text and lists", () => {
    const md = "# 5 Things That Make GTA VI Exciting\n\nAfter **years** of waiting.\n\n- One\n- Two";
    assert.equal(looksLikeMarkdown(md), true);
    const html = markdownToHtml(md);
    assert.match(html, /<h2>5 Things That Make GTA VI Exciting<\/h2>/);
    assert.match(html, /<strong>years<\/strong>/);
    assert.match(html, /<ul>\s*<li>One<\/li>/);
    assert.doesNotMatch(html, /<h1/);
  });
  test("ordinary sentences are left as plain text", () => {
    assert.equal(looksLikeMarkdown("Rockstar takes players back to Vice City. It costs 5 * 3 pesos."), false);
  });
  test("an empty editor saves no body", () => { assert.equal(cleanBodyHtml("<p></p>"), ""); assert.equal(cleanBodyHtml("<p>Hi</p>"), "<p>Hi</p>"); });
});
