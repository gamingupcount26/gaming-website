import { useState, type ReactNode } from "react";
import { ArrowRight, Mail, Sparkles } from "lucide-react";
import { subscribeToNewsletter } from "@/lib/newsletter";

export function Newsletter({ heading, text }: { heading?: ReactNode; text?: string } = {}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  return <section id="newsletter" className="gp-newsletter gp-paper gp-torn">
    <div className="gp-wrap gp-newsletter-inner">
      <div className="gp-mail-art" aria-hidden="true"><Mail strokeWidth={1.3} /><Sparkles className="gp-mail-spark" /></div>
      <h2 className="gp-display">{heading ?? <>STAY IN<br/><span className="gp-highlight">THE LOOP</span></>}</h2>
      <div className="gp-newsletter-copy"><p>{text ?? "Get the biggest gaming news, features, and Filipino gaming updates straight to your inbox."}</p>
      <form onSubmit={async e => { e.preventDefault(); setBusy(true); setStatus(""); try { await subscribeToNewsletter(name, email); setStatus("You're on the list. Thanks for joining the community!"); setName(""); setEmail(""); } catch { setStatus("Subscriptions aren’t open yet. Please try again once the newsletter is connected."); } finally { setBusy(false); } }}>
        <label className="sr-only" htmlFor="gp-name">Your name</label><input id="gp-name" type="text" required maxLength={100} placeholder="Your name" value={name} onChange={e => setName(e.target.value)} autoComplete="name"/><label className="sr-only" htmlFor="gp-email">Your email address</label><input id="gp-email" type="email" required placeholder="Enter your email" value={email} onChange={e => setEmail(e.target.value)} autoComplete="email"/><button className="gp-button" disabled={busy}>{busy ? "Joining…" : "Subscribe"}<ArrowRight size={17}/></button>
      </form><small>By subscribing, you agree to receive GamersPinas emails.</small><p className="gp-form-status" role="status">{status}</p></div>
    </div><div className="gp-pixels gp-news-pixels" aria-hidden="true"/>
  </section>;
}
