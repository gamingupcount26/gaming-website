import { Link } from "@tanstack/react-router";
import { Search as SearchIcon, ArrowLeft, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { searchSite, searchSections, searchTerms, type SearchSection } from "@/core/site-search";
import { samplePosts } from "@/core/gaming-samples";
import "./search.css";
import type { ArticlePageData, SearchPageData, CategoryPageData, AuthorPageData } from "@/core/contracts";
import { NewsCard, Badge } from "./Shared";
import { isSamplePost } from "@/core/gaming-samples";
import { ArticleByline, ArticleLayout, type TrendingStory } from "./ArticleLayout";
import { embedYoutubeLinks } from "@/core/youtube";
export { News as Blog } from "./News";
export function Search({data}: {data:SearchPageData}) {
  const [draft, setDraft] = useState(data.query);
  const [tab, setTab] = useState<"All" | SearchSection>("All");
  useEffect(() => { setDraft(data.query); setTab("All"); }, [data.query]);
  const hits = useMemo(() => searchSite(data.query, data.results.length ? data.results : samplePosts), [data.query, data.results]);
  const counts = Object.fromEntries(searchSections.map(s => [s, hits.filter(h => h.section === s).length]));
  const shown = tab === "All" ? hits : hits.filter(h => h.section === tab);
  const terms = searchTerms(data.query);
  const submit = (q: string) => { setDraft(q); data.onQueryChange(q.trim()); };
  return <section className="gp-page gp-paper gp-search"><div className="gp-wrap">
    <p className="gp-kicker">FIND YOUR NEXT STORY</p><h1 className="gp-display">SEARCH SavePHoint</h1>
    <form role="search" className="gp-search-form" onSubmit={e => { e.preventDefault(); submit(draft); }}>
      <SearchIcon aria-hidden="true"/>
      <input type="search" aria-label="Search the site" placeholder="Search news, reviews, features, esports and guides…" value={draft} onChange={e => setDraft(e.target.value)} autoFocus/>
      {draft && <button type="button" className="gp-search-clear" aria-label="Clear search" onClick={() => submit("")}><X size={18}/></button>}
      <button type="submit" className="gp-button">Search</button>
    </form>
    {!data.query ? <div className="gp-search-empty"><p>Try a popular search:</p><div>{["Black Myth", "Monster Hunter", "MPL", "Valorant", "PS5", "Genshin"].map(t => <button key={t} type="button" onClick={() => submit(t)}>{t}</button>)}</div></div> : <>
      <p className="gp-search-count" aria-live="polite">{hits.length} {hits.length === 1 ? "result" : "results"} for “{data.query}”</p>
      <div className="gp-search-tabs" role="tablist" aria-label="Filter results by section">{(["All", ...searchSections] as const).map(s => <button key={s} role="tab" aria-selected={tab === s} className={tab === s ? "is-active" : ""} disabled={s !== "All" && !counts[s]} onClick={() => setTab(s)}>{s} <span>{s === "All" ? hits.length : counts[s]}</span></button>)}</div>
      {shown.length ? <div className="gp-search-results">{shown.map(h => <Link key={h.id} to={h.link.to} params={{ slug: h.link.slug }} className="gp-search-hit">
        <div className="gp-search-thumb">{h.image ? <img src={h.image} alt="" loading="lazy"/> : <SearchIcon/>}</div>
        <div><span className="gp-badge">{h.section}</span><small>{h.kind}</small><h3><Mark text={h.title} terms={terms}/></h3><p><Mark text={h.excerpt} terms={terms}/></p></div>
      </Link>)}</div> : <div className="gp-search-empty"><p>No matches. Check the spelling or try fewer words.</p></div>}
    </>}
  </div></section>;
}
function Mark({ text, terms }: { text: string; terms: string[] }) {
  if (!terms.length) return <>{text}</>;
  const re = new RegExp(`\\b(${terms.join("|")})`, "gi"); // terms are already letters/digits only
  return <>{text.split(re).map((part, i) => i % 2 ? <mark key={i}>{part}</mark> : part)}</>;
}
const articleDate = (iso: string) => new Intl.DateTimeFormat("en", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }).format(Date.parse(iso));

export function Article({data}: {data:ArticlePageData}) {
  const p = data.post;
  const readTime = p ? p.read_time || Math.max(1, Math.ceil((p.content || "").replace(/<[^>]*>/g, " ").split(/\s+/).length / 200)) : 0;
  const trending: TrendingStory[] = data.relatedPosts.slice(0, 4).map((post) => ({
    id: post.id,
    title: post.title,
    meta: `${isSamplePost(post) ? "Sample story" : articleDate(post.published_at)} · ${post.author_name || "SavePHoint Staff"}`,
    link: { to: "/news/$slug", slug: post.slug },
  }));
  return <section className="gp-page gp-paper"><div className="gp-wrap gp-article">
    <Link to="/news" search={{q:"",category:""}} className="gp-text-link"><ArrowLeft size={16}/> Back to news</Link>
    {!p ? <h1 className="gp-display">{data.loading ? "LOADING…" : "STORY NOT FOUND"}</h1> : <ArticleLayout section="News" trending={trending}>
      <div className="gp-article-meta"><Badge>{p.category}</Badge></div>
      <h1 className="gp-display">{p.title}</h1>
      <p className="gp-article-deck">{p.excerpt}</p>
      {isSamplePost(p) && <p className="gp-demo-note">Sample article · Not verified news · AI-generated artwork</p>}
      <ArticleByline author={p.author_name || "SavePHoint Staff"} meta={`${isSamplePost(p) ? "Sample story" : articleDate(p.published_at)} · ${readTime} min read`} />
      {p.featured_image && <img className="gp-article-cover" src={p.featured_image} alt={p.title} width={1200} height={675} fetchPriority="high"/>}
      <div className="gp-article-body gp-rich" ref={data.contentRef} onClickCapture={data.onContentClick} dangerouslySetInnerHTML={{__html:embedYoutubeLinks(p.content || "")}}/>
      <div className="gp-article-sharing">
        <button className="gp-button" onClick={data.onCopyLink}>Copy article link</button>
        <button className="gp-button" onClick={()=>window.open("https://www.facebook.com/sharer/sharer.php?u="+encodeURIComponent(window.location.href),"_blank","noopener,noreferrer")}>Share on Facebook</button>
        <button className="gp-button" onClick={()=>window.open("https://twitter.com/intent/tweet?text="+encodeURIComponent(p.title)+"&url="+encodeURIComponent(window.location.href),"_blank","noopener,noreferrer")}>Share on X</button>
      </div>
      <h2 className="gp-display gp-related-title">KEEP READING</h2>
      <div className="gp-list-grid">{data.relatedPosts.map(post=><NewsCard key={post.id} post={post}/>)}</div>
    </ArticleLayout>}
  </div></section>;
}
export function Category({data}: {data:CategoryPageData}) { return <section className="gp-page gp-paper"><div className="gp-wrap"><h1 className="gp-display">{data.category?.name || "TOPIC"}</h1><div className="gp-list-grid">{data.posts.map(p=><NewsCard key={p.id} post={p}/>)}</div></div></section>; }
export function Author({data}: {data:AuthorPageData}) { return <section className="gp-page gp-paper"><div className="gp-wrap"><h1 className="gp-display">{data.author?.name || "OUR EDITORS"}</h1><div className="gp-list-grid">{data.posts.map(p=><NewsCard key={p.id} post={p}/>)}</div></div></section>; }
