import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Music2, MessageCircle, ArrowRight, ArrowUpRight, Bell, Clock3, Menu, Search, X, Gamepad2, Play, Users, Camera, ChevronRight } from "lucide-react";
import type { Post } from "@/core/contracts";
import { Newsletter } from "./Newsletter";
import { isSamplePost } from "@/core/gaming-samples";

export const topics = ["Game News", "Releases", "Esports", "Reviews", "Guides", "Features"];
export function categoryForTopic(topic: string) { return topic === "Releases" ? "Game Releases" : topic === "Game News" ? "" : topic; }
export function Brand() { return <span className="gp-brand">Save<span>PH</span>oint<i aria-hidden="true"/></span>; }
export function Header() {
  const pathname = useRouterState({ select: s => s.location.pathname });
  const activeCategory = useRouterState({ select: s => (s.location.search as {category?:string}).category || "" });
  const [menu, setMenu] = useState(false), [search, setSearch] = useState(false), [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => { if (search) inputRef.current?.focus(); }, [search]);
  const links = ["Home", "News", "Reviews", "Features", "Esports", "Guides"];
  return <header className="gp-header"><div className="gp-wrap gp-header-inner">
    <Link to="/" aria-label="SavePHoint home"><Brand/></Link>
    <nav className={menu ? "gp-nav is-open" : "gp-nav"} aria-label="Main navigation">{links.map(name => name === "Home" ? <Link key={name} to="/" onClick={() => setMenu(false)} className={pathname === "/" ? "is-active" : ""}>{name}</Link> : name === "Features" ? <Link key={name} to="/features" onClick={() => setMenu(false)} className={pathname.startsWith("/features") ? "is-active" : ""} aria-current={pathname.startsWith("/features") ? "page" : undefined}>{name}</Link> : name === "Guides" ? <Link key={name} to="/guides" onClick={() => setMenu(false)} className={pathname.startsWith("/guides") ? "is-active" : ""} aria-current={pathname.startsWith("/guides") ? "page" : undefined}>{name}</Link> : name === "Esports" ? <Link key={name} to="/esports" onClick={() => setMenu(false)} className={pathname.startsWith("/esports") ? "is-active" : ""} aria-current={pathname.startsWith("/esports") ? "page" : undefined}>{name}</Link> : name === "Reviews" ? <Link key={name} to="/reviews" onClick={() => setMenu(false)} className={pathname.startsWith("/reviews") ? "is-active" : ""} aria-current={pathname.startsWith("/reviews") ? "page" : undefined}>{name}</Link> : <Link key={name} to="/news" search={{q:"",category:name === "News" ? "" : name}} onClick={() => setMenu(false)} className={pathname.startsWith("/news") && (name === "News" ? !activeCategory : activeCategory === name) ? "is-active" : ""} aria-current={pathname.startsWith("/news") && (name === "News" ? !activeCategory : activeCategory === name) ? "page" : undefined}>{name}</Link>)}</nav>
    <div className="gp-header-actions"><button className="gp-icon-button" aria-label={search ? "Close search" : "Search articles"} aria-expanded={search} onClick={() => setSearch(!search)}>{search ? <X size={20}/> : <Search size={20}/>}</button><a href="/#newsletter" className="gp-button gp-header-subscribe">Subscribe <Bell size={14} fill="currentColor"/></a><button className="gp-icon-button gp-mobile-toggle" aria-label="Toggle navigation" aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <X/> : <Menu/>}</button></div>
  </div>{search && <div className="gp-search-panel"><form action="/search"><label htmlFor="gp-search">Find your next story</label><div><input ref={inputRef} id="gp-search" name="q" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search games, esports, guides…"/><button className="gp-button">Search<ArrowRight size={16}/></button></div></form></div>}</header>;
}
export function Metadata({post}: {post:Post}) { return <span className="gp-meta"><Clock3 size={12}/>{isSamplePost(post) ? "Demo story" : new Intl.DateTimeFormat("en", {month:"short",day:"numeric",year:"numeric"}).format(new Date(post.published_at))}</span>; }
export function Badge({children}: {children:React.ReactNode}) { return <span className="gp-badge">{children}</span>; }
export function NewsCard({post, variant="regular"}: {post:Post;variant?:"regular"|"lead"|"compact"}) {
  return <Link to="/news/$slug" params={{slug:post.slug}} className={`gp-card gp-card-${variant}`}>
    <div className="gp-card-image">{post.featured_image ? <img src={post.featured_image} alt="" loading="lazy"/> : <Gamepad2 size={64}/>}</div>
    <div className="gp-card-copy"><Badge>{post.category}</Badge><h3>{post.title}</h3>{variant !== "compact" && <p>{post.excerpt}</p>}<Metadata post={post}/></div>
    {variant === "lead" && <ArrowUpRight className="gp-card-arrow" size={26}/>}
  </Link>;
}
const socials = [["Facebook","https://www.facebook.com/gaming/",Users],["YouTube","https://www.youtube.com/results?search_query=Philippine+gaming",Play],["X","https://x.com/search?q=filipino%20gamers",X],["Instagram","https://www.instagram.com/explore/tags/filipinogamers/",Camera],["TikTok","https://www.tiktok.com/tag/filipinogamers",Music2],["Discord","https://discord.com/servers",MessageCircle]] as const;
export function Footer() {
  const pathname = useRouterState({ select: s => s.location.pathname });
  const col = (title: string, links: React.ReactNode) => <div className="gp-footer-col"><h2>{title}</h2>{links}</div>;
  return <>{!pathname.startsWith("/guides") && <Newsletter/>}<footer className="gp-footer"><div className="gp-wrap gp-footer-grid gp-footer-full"><div><Link to="/"><Brand/></Link><small className="gp-footer-credit">POWERED BY UPCOUNT ONLINE</small><p>The Philippines' home for gaming news, reviews, features, esports, and guides.</p><div className="gp-socials">{socials.map(([n,u,I])=><a key={n} href={u} aria-label={`SavePHoint on ${n}`} target="_blank" rel="noreferrer"><I size={17}/></a>)}</div></div>
    {col("Explore",<><Link to="/">Home</Link><Link to="/news" search={{q:"",category:""}}>News</Link><Link to="/reviews">Reviews</Link><Link to="/features">Features</Link><Link to="/esports">Esports</Link><Link to="/guides">Guides</Link></>)}
    {col("Categories",<>{["Games","Hardware","Accessories","Peripherals"].map(c=><Link key={c} to="/reviews" search={{category:c}}>{c}</Link>)}</>)}
    {col("About",<><Link to="/about">About Us</Link><Link to="/about" hash="team">Our Team</Link><Link to="/privacy">Privacy Policy</Link><Link to="/terms">Terms of Service</Link></>)}
    <div className="gp-footer-manifesto"><div className="gp-checkers gp-footer-checkers" aria-hidden="true"/><p>For Filipino Gamers.<br/><strong>By Filipino Gamers.</strong><span className="gp-scribble"/></p></div>
  </div><div className="gp-wrap gp-footer-bottom"><span>© {new Date().getFullYear()} SavePHoint. All rights reserved.</span><span>PLAY. DISCOVER. CONNECT.</span></div></footer></>;
}
