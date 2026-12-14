import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { ArrowRight, ArrowDownLeft, Crown, Gamepad2, CalendarDays, Trophy, Star, BookOpen, Layers3 } from "lucide-react";
import type { HomePageData } from "@/core/contracts";
import { isSamplePost } from "@/core/gaming-samples";
import { gamingMedia } from "./media";
import { BannerLettering } from "./BannerLettering";
import titleArt from "@/assets/home-banner-title.png.asset.json";
import crownArt from "@/assets/home-banner-crown.png.asset.json";
import { NewsCard, topics, categoryForTopic } from "./Shared";

const filters = ["All News", "Game Releases", "Updates", "Esports", "Industry"];
const icons = [Gamepad2, CalendarDays, Trophy, Star, BookOpen, Layers3];
export default function Home({data}: {data:HomePageData}) {
  const category = useRouterState({select:s => (s.location.search as {category?:string}).category || ""});
  const navigate = useNavigate({from:"/"});
  const posts = data.latestPosts;
  const filtered = category ? posts.filter(p => p.category === category) : posts;
  const demo = posts.some(isSamplePost);
  return <div className="gp-home">
    <section className="gp-hero"><img className="gp-hero-header" src={gamingMedia.hero} alt="" width={1920} height={641} fetchPriority="high"/><BannerLettering title={titleArt.url} crown={crownArt.url} height={641}/><div className="gp-hero-copy"><h1 className="gp-display"><Crown className="gp-hero-crown" aria-hidden="true" strokeWidth={1.6}/>THE<br/>PHILIPPINES’<br/>HOME FOR<br/><span className="gp-highlight">GAMING</span><br/><span className="gp-highlight gp-highlight-last">NEWS</span></h1><p>The latest in games, esports, releases,<br className="gp-desktop-break"/> updates, and the Filipino gaming scene.</p><a className="gp-button" href="#latest">Read the Latest <ArrowRight size={20}/></a></div><img className="gp-hero-collage" src={gamingMedia.heroCollage} alt="Filipino gaming heroine, futuristic characters, Philippine flag, and a neon-accented controller" width={1300} height={641}/></section>
    <section id="latest" className="gp-latest gp-paper gp-torn"><div className="gp-wrap"><div className="gp-section-top"><h2 className="gp-display gp-underlined">LATEST<br/>NEWS</h2><div className="gp-filters" aria-label="Filter latest news">{filters.map(f=><button key={f} aria-pressed={category === (f === "All News" ? "" : f)} className={category === (f === "All News" ? "" : f) ? "is-active" : ""} onClick={() => navigate({to:".",search:{category:f === "All News" ? undefined : f},resetScroll:false})}>{f}</button>)}</div><Link className="gp-text-link" to="/news" search={{q:"",category:""}}>View More News <ArrowRight size={19}/></Link></div>
    {demo && <p className="gp-demo-note"><span/> PREVIEW EDITION · Sample stories & AI-generated artwork. Not verified news.</p>}
    {data.loading ? <p className="gp-empty">Loading the latest stories…</p> : filtered.length ? <div className="gp-latest-grid"><NewsCard post={filtered[0]} variant="lead"/><div className="gp-secondary-news">{filtered.slice(1,4).map(p=><NewsCard key={p.id} post={p} variant="compact"/>)}</div></div> : <p className="gp-empty">No stories in this topic yet. Try All News.</p>}</div></section>
    <section className="gp-topics"><div className="gp-wrap gp-topics-inner"><h2 className="gp-display gp-underlined">BROWSE<br/>BY TOPIC</h2><div className="gp-topic-links">{topics.map((t,i)=>{ const Icon = icons[i]; return <Link key={t} to="/news" search={{q:"",category:categoryForTopic(t)}}><Icon strokeWidth={1.6}/><span>{t}</span></Link>;})}</div></div></section>
    <section className="gp-features"><div className="gp-wrap gp-features-grid"><aside className="gp-trending"><h2 className="gp-display">TRENDING<br/><span className="gp-highlight">IN THE PH</span><ArrowDownLeft aria-hidden="true"/></h2><ol>{posts.slice(0,5).map((p,i)=><li key={p.id}><span>{i+1}</span><Link to="/news/$slug" params={{slug:p.slug}}>{p.title}</Link></li>)}</ol><p>{demo ? "SAMPLE EDITOR’S PICKS" : "FROM THE SavePHoint DESK"}</p></aside><div className="gp-featured"><h2 className="gp-display gp-underlined">FEATURED STORIES</h2><div className="gp-featured-grid">{(data.featuredPosts.length > 4 ? data.featuredPosts.slice(4,7) : posts.slice(0,3)).map(p=><NewsCard key={p.id} post={p}/>)}</div></div></div></section>
  </div>;
}
