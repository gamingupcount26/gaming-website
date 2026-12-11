import { Link } from "@tanstack/react-router";
import { Search as SearchIcon, ArrowLeft, X } from "lucide-react";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { searchSite, searchSections, searchTerms, type SearchSection } from "@/core/site-search";
import { samplePosts } from "@/core/gaming-samples";
import "./search.css";
import type { ArticlePageData, SearchPageData, CategoryPageData, AuthorPageData } from "@/core/contracts";
import { NewsCard, Badge, Metadata } from "./Shared";
import { isSamplePost } from "@/core/gaming-samples";
import { subscribeToNewsletter } from "@/lib/newsletter";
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
    <p className="gp-kicker">FIND YOUR NEXT STORY</p><h1 className="gp-display">SEARCH GAMERSPINAS</h1>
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
export function Article({data}: {data:ArticlePageData}) {
 const p = data.post;
 const [promptOpen, setPromptOpen] = useState(false);
 const [subscriberName, setSubscriberName] = useState("");
 const [subscriberEmail, setSubscriberEmail] = useState("");
 const [promptStatus, setPromptStatus] = useState("");
 const [promptBusy, setPromptBusy] = useState(false);
 useEffect(() => {
   setPromptOpen(false);
   if (!p || typeof window === "undefined") return;
   try {
     if (window.localStorage.getItem("gp-newsletter-subscribed") === "1") return;
     const dismissedAt = Number(window.localStorage.getItem("gp-newsletter-dismissed-" + p.id) || 0);
     if (dismissedAt && Date.now() - dismissedAt < 30 * 24 * 60 * 60 * 1000) return;
   } catch { /* Storage may be unavailable; still allow the prompt. */ }
   const timer = window.setTimeout(() => setPromptOpen(true), 20000);
   return () => window.clearTimeout(timer);
 }, [p?.id]);
 const dismissPrompt = () => {
   try { if (p) window.localStorage.setItem("gp-newsletter-dismissed-" + p.id, String(Date.now())); } catch { /* Ignore storage errors. */ }
   setPromptOpen(false);
 };
 const submitPrompt = async (event: FormEvent<HTMLFormElement>) => {
   event.preventDefault(); setPromptBusy(true); setPromptStatus("");
   try {
     await subscribeToNewsletter(subscriberName, subscriberEmail);
     try { window.localStorage.setItem("gp-newsletter-subscribed", "1"); } catch { /* Ignore storage errors. */ }
     setPromptStatus("Subscription complete. Welcome to GamersPinas.");
     window.setTimeout(() => setPromptOpen(false), 2200);
   } catch (error) { setPromptStatus(error instanceof Error ? error.message : "Subscription failed. Please try again."); }
   finally { setPromptBusy(false); }
 };
 return <section className="gp-page gp-paper"><div className="gp-wrap gp-article"><Link to="/news" search={{q:"",category:""}} className="gp-text-link"><ArrowLeft size={16}/> Back to news</Link>{!p ? <h1 className="gp-display">{data.loading ? "LOADING…" : "STORY NOT FOUND"}</h1> : <><div className="gp-article-meta"><Badge>{p.category}</Badge><Metadata post={p}/><span className="gp-meta">By {p.author_name || "GamersPinas Staff"} · {p.read_time || Math.max(1,Math.ceil((p.content || "").replace(/<[^>]*>/g," ").split(/\s+/).length/200))} min read</span></div><h1 className="gp-display">{p.title}</h1><p className="gp-article-deck">{p.excerpt}</p>{isSamplePost(p)&&<p className="gp-demo-note">Sample article · Not verified news · AI-generated artwork</p>}{p.featured_image&&<img className="gp-article-cover" src={p.featured_image} alt={p.title} width={1200} height={675} fetchPriority="high"/>}<div className="gp-article-body" ref={data.contentRef} onClickCapture={data.onContentClick} dangerouslySetInnerHTML={{__html:p.content || ""}}/><div className="gp-article-sharing"><button className="gp-button" onClick={data.onCopyLink}>Copy article link</button><button className="gp-button" onClick={()=>window.open("https://www.facebook.com/sharer/sharer.php?u="+encodeURIComponent(window.location.href),"_blank","noopener,noreferrer")}>Share on Facebook</button><button className="gp-button" onClick={()=>window.open("https://twitter.com/intent/tweet?text="+encodeURIComponent(p.title)+"&url="+encodeURIComponent(window.location.href),"_blank","noopener,noreferrer")}>Share on X</button></div><h2 className="gp-display gp-related-title">KEEP READING</h2><div className="gp-list-grid">{data.relatedPosts.map(post=><NewsCard key={post.id} post={post}/>)}</div></>}</div>
 {p && promptOpen && <div className="gp-subscribe-overlay" onMouseDown={event => { if (event.target === event.currentTarget) dismissPrompt(); }}>
   <section className="gp-subscribe-modal" role="dialog" aria-modal="true" aria-labelledby="gp-subscribe-title" aria-describedby="gp-subscribe-description">
     <button type="button" className="gp-subscribe-close" aria-label="Close newsletter signup" onClick={dismissPrompt}><X size={21}/></button>
     <p className="gp-kicker">THE GAMERSPINAS NEWSLETTER</p><h2 id="gp-subscribe-title" className="gp-display">STAY IN THE LOOP.</h2>
     <p id="gp-subscribe-description">Get the latest gaming news, Filipino gaming stories, and exclusive updates straight to your inbox.</p>
     <form onSubmit={submitPrompt}>
       <label htmlFor="gp-prompt-name">Name</label><input id="gp-prompt-name" name="name" type="text" required maxLength={100} autoComplete="name" value={subscriberName} onChange={event => setSubscriberName(event.target.value)}/>
       <label htmlFor="gp-prompt-email">Email address</label><input id="gp-prompt-email" name="email" type="email" required autoComplete="email" value={subscriberEmail} onChange={event => setSubscriberEmail(event.target.value)}/>
       <button className="gp-button" type="submit" disabled={promptBusy}>{promptBusy ? "Joining…" : "Get Exclusive News"} <ArrowLeft size={17}/></button>
     </form><p className="gp-subscribe-status" role="status" aria-live="polite">{promptStatus}</p><small>Unsubscribe any time. We respect your inbox.</small>
   </section></div>}
 </section>;
}
export function Category({data}: {data:CategoryPageData}) { return <section className="gp-page gp-paper"><div className="gp-wrap"><h1 className="gp-display">{data.category?.name || "TOPIC"}</h1><div className="gp-list-grid">{data.posts.map(p=><NewsCard key={p.id} post={p}/>)}</div></div></section>; }
export function Author({data}: {data:AuthorPageData}) { return <section className="gp-page gp-paper"><div className="gp-wrap"><h1 className="gp-display">{data.author?.name || "OUR EDITORS"}</h1><div className="gp-list-grid">{data.posts.map(p=><NewsCard key={p.id} post={p}/>)}</div></div></section>; }
