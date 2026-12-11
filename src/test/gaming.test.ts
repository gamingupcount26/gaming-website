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
