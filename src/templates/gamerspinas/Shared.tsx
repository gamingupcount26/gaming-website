import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Bell, Clock3, Menu, Search, X, Gamepad2, Play, Users, Camera, ChevronRight } from "lucide-react";
import type { Post } from "@/core/contracts";
import { isSamplePost } from "@/core/gaming-samples";

export const topics = ["Game News", "Releases", "Esports", "Reviews", "Guides", "Features"];
export function categoryForTopic(topic: string) { return topic === "Releases" ? "Game Releases" : topic === "Game News" ? "" : topic; }
export function Brand() { return <span className="gp-brand">GAMERS<span>PINAS</span><i aria-hidden="true"/></span>; }
export function Header() {
  const pathname = useRouterState({ select: s => s.location.pathname });
  const activeCategory = useRouterState({ select: s => (s.location.search as {category?:string}).category || "" });
  const [menu, setMenu] = useState(false), [search, setSearch] = useState(false), [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => { if (search) inputRef.current?.focus(); }, [search]);
  const links = ["Home", "News", "Reviews", "Features", "Esports", "Guides"];
  return <header className="gp-header"><div className="gp-wrap gp-header-inner">
    <Link to="/" aria-label="GamersPinas home"><Brand/></Link>
    <nav className={menu ? "gp-nav is-open" : "gp-nav"} aria-label="Main navigation">{links.map(name => name === "Home" ? <Link key={name} to="/" onClick={() => setMenu(false)} className={pathname === "/" ? "is-active" : ""}>{name}</Link> : name === "Reviews" ? <Link key={name} to="/reviews" onClick={() => setMenu(false)} className={pathname.startsWith("/reviews") ? "is-active" : ""} aria-current={pathname.startsWith("/reviews") ? "page" : undefined}>{name}</Link> : <Link key={name} to="/blogs" search={{q:"",category:name === "News" ? "" : name}} onClick={() => setMenu(false)} className={pathname.startsWith("/blogs") && (name === "News" ? !activeCategory : activeCategory === name) ? "is-active" : ""} aria-current={pathname.startsWith("/blogs") && (name === "News" ? !activeCategory : activeCategory === name) ? "page" : undefined}>{name}</Link>)}</nav>
    <div className="gp-header-actions"><button className="gp-icon-button" aria-label={search ? "Close search" : "Search articles"} aria-expanded={search} onClick={() => setSearch(!search)}>{search ? <X size={20}/> : <Search size={20}/>}</button><a href="/#newsletter" className="gp-button gp-header-subscribe">Subscribe <Bell size={14} fill="currentColor"/></a><button className="gp-icon-button gp-mobile-toggle" aria-label="Toggle navigation" aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <X/> : <Menu/>}</button></div>
  </div>{search && <div className="gp-search-panel"><form action="/search"><label htmlFor="gp-search">Find your next story</label><div><input ref={inputRef} id="gp-search" name="q" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search games, esports, guides…"/><button className="gp-button">Search<ArrowRight size={16}/></button></div></form></div>}</header>;
}
export function Metadata({post}: {post:Post}) { return <span className="gp-meta"><Clock3 size={12}/>{isSamplePost(post) ? "Demo story" : new Intl.DateTimeFormat("en", {month:"short",day:"numeric",year:"numeric"}).format(new Date(post.published_at))}</span>; }
export function Badge({children}: {children:React.ReactNode}) { return <span className="gp-badge">{children}</span>; }
export function NewsCard({post, variant="regular"}: {post:Post;variant?:"regular"|"lead"|"compact"}) {
  return <Link to="/blogs/$slug" params={{slug:post.slug}} className={`gp-card gp-card-${variant}`}>
    <div className="gp-card-image">{post.featured_image ? <img src={post.featured_image} alt="" loading="lazy"/> : <Gamepad2 size={64}/>}</div>
    <div className="gp-card-copy"><Badge>{post.category}</Badge><h3>{post.title}</h3>{variant !== "compact" && <p>{post.excerpt}</p>}<Metadata post={post}/></div>
    {variant === "lead" && <ArrowUpRight className="gp-card-arrow" size={26}/>}
  </Link>;
}
export function Footer() {
  return <footer className="gp-footer"><div className="gp-wrap gp-footer-grid"><div><Link to="/"><Brand/></Link><p>Gaming news for the<br/>Filipino community.</p><div className="gp-socials"><a href="https://www.youtube.com/results?search_query=Philippine+gaming" aria-label="Explore Philippine gaming on YouTube" target="_blank" rel="noreferrer"><Play size={17}/></a><a href="https://www.facebook.com/gaming/" aria-label="Explore Facebook Gaming" target="_blank" rel="noreferrer"><Users size={16}/></a><a href="https://www.instagram.com/explore/tags/filipinogamers/" aria-label="Explore Filipino gamers on Instagram" target="_blank" rel="noreferrer"><Camera size={17}/></a></div></div>
    <div className="gp-footer-links"><Link to="/blogs" search={{q:"",category:""}}>News<ChevronRight size={11}/></Link><Link to="/reviews">Reviews<ChevronRight size={11}/></Link><Link to="/blogs" search={{q:"",category:"Features"}}>Features<ChevronRight size={11}/></Link></div><div className="gp-footer-links">{["Esports","Guides"].map(t=><Link key={t} to="/blogs" search={{q:"",category:t}}>{t}<ChevronRight size={11}/></Link>)}<Link to="/about">About<ChevronRight size={11}/></Link></div><div className="gp-footer-manifesto"><span className="gp-islands" aria-hidden="true">✦<br/>　✦<br/>　　✦</span><p>For Filipino Gamers.<br/><strong>By Filipino Gamers.</strong><span className="gp-scribble"/></p></div>
  </div><div className="gp-wrap gp-footer-bottom"><span>© {new Date().getFullYear()} GamersPinas. All rights reserved.</span><span>PLAY. DISCOVER. CONNECT.</span></div></footer>;
}
