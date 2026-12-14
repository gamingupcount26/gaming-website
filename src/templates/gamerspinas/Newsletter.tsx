import { useState, type ReactNode } from "react";
import { ArrowRight, Mail, Sparkles } from "lucide-react";
import { useRouterState } from "@tanstack/react-router";
import { subscribeToNewsletter } from "@/lib/newsletter";

export function Newsletter({ heading, text }: { heading?: ReactNode; text?: string } = {}) {
  const pathname = useRouterState({ select: s => s.location.pathname });
  const section = pathname.split("/")[1] ?? "";
  const editions: Record<string, { title: string; text: string }> = {
    news: { title: "GET GAMING NEWS", text: "Gaming news, new releases, and updates from the Filipino gaming scene — straight to your inbox." },
    reviews: { title: "GET REVIEW UPDATES", text: "Our latest game and hardware reviews, editor’s picks, and must-know verdicts — straight to your inbox." },
    features: { title: "GET FEATURE STORIES", text: "Interviews, gaming culture, industry insights, and exclusive long-form stories — straight to your inbox." },
    esports: { title: "GET ESPORTS UPDATES", text: "Match results, tournament schedules, team news, and exclusive esports stories — straight to your inbox." },
    guides: { title: "GET NEW GUIDES", text: "Game guides, walkthroughs, builds, tips, and hardware how-tos — straight to your inbox." },
    about: { title: "JOIN OUR COMMUNITY", text: "Discover the stories and people shaping Filipino gaming with the latest from SavePHoint." },
    privacy: { title: "STAY IN THE LOOP", text: "Choose to receive gaming stories and SavePHoint updates — straight to your inbox." },
    terms: { title: "KEEP UP WITH US", text: "Get the latest gaming stories, reviews, and guides from SavePHoint — straight to your inbox." },
    search: { title: "DISCOVER MORE", text: "Find your next favourite gaming story with news, reviews, and guides — straight to your inbox." },
  };
  const edition = editions[section] ?? { title: "GET GAMING UPDATES", text: "The biggest gaming news, reviews, features, esports, and guides — straight to your inbox." };
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  return <section id="newsletter" className="gp-newsletter gp-paper gp-torn">
    <div className="gp-wrap gp-newsletter-inner">
      <div className="gp-mail-art" aria-hidden="true"><Mail strokeWidth={1.3} /><Sparkles className="gp-mail-spark" /></div>
      <h2 className="gp-display">{heading ?? <>{edition.title}<br/><span className="gp-highlight">IN YOUR INBOX</span></>}</h2>
      <div className="gp-newsletter-copy"><p>{text ?? edition.text}</p>
      <form onSubmit={async e => { e.preventDefault(); setBusy(true); setStatus(""); try { await subscribeToNewsletter(name, email); setStatus("You're on the list. Thanks for joining the community!"); setName(""); setEmail(""); } catch { setStatus("Subscriptions aren’t open yet. Please try again once the newsletter is connected."); } finally { setBusy(false); } }}>
        <label className="sr-only" htmlFor="gp-name">Your name</label><input id="gp-name" type="text" required maxLength={100} placeholder="Your name" value={name} onChange={e => setName(e.target.value)} autoComplete="name"/><label className="sr-only" htmlFor="gp-email">Your email address</label><input id="gp-email" type="email" required placeholder="Enter your email" value={email} onChange={e => setEmail(e.target.value)} autoComplete="email"/><button className="gp-button" disabled={busy}>{busy ? "Joining…" : "Subscribe"}<ArrowRight size={17}/></button>
      </form><small>By subscribing, you agree to receive SavePHoint emails.</small><p className="gp-form-status" role="status">{status}</p></div>
    </div><div className="gp-pixels gp-news-pixels" aria-hidden="true"/>
  </section>;
}
