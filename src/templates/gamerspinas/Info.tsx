import { Link } from "@tanstack/react-router";
import { Crown, Gamepad2, Trophy, BookOpen, Star, Newspaper, Users, ShieldCheck, Heart, Zap } from "lucide-react";
import hero from "@/assets/esports-team.webp.asset.json";
import "./info.css";

const UPDATED = "December 11, 2026";
const EMAIL = "hello@gamerspinas.com";

function InfoHero({ kicker, title, lime, text }: { kicker: string; title: string; lime: string; text: string }) {
  return <section className="gp-info-hero"><div className="gp-wrap">
    <p className="gp-kicker">{kicker}</p>
    <h1 className="gp-display"><Crown className="gp-info-crown" aria-hidden="true" />{title} <span className="gp-highlight">{lime}</span></h1>
    <p className="gp-info-lede">{text}</p>
  </div></section>;
}

const pillars = [
  { icon: Newspaper, t: "News", b: "Fast, accurate coverage of releases, updates and industry moves that matter to Filipino players." },
  { icon: Star, t: "Reviews", b: "Honest scores on games, hardware and peripherals, tested with local prices and play habits in mind." },
  { icon: Trophy, t: "Esports", b: "MPL, VCT, Dota and the grassroots scene — results, rankings and stories from Filipino teams." },
  { icon: BookOpen, t: "Guides", b: "Walkthroughs, builds and tips written to help you play better, whatever your platform." },
];
const values = [
  { icon: ShieldCheck, t: "Accuracy first", b: "We verify before we publish, correct mistakes openly and never pass off rumours as fact." },
  { icon: Heart, t: "Community driven", b: "We write for Pinoy gamers on PC, console and mobile — from the computer shop to the main stage." },
  { icon: Zap, t: "Independent", b: "Our scores and opinions are our own. Sponsored content is always clearly labelled." },
];
const team = [
  { icon: Newspaper, t: "Editorial Desk", b: "Plans coverage, edits every story and keeps our reporting fair and fact-checked." },
  { icon: Star, t: "Reviews Team", b: "Plays, tests and scores games and hardware using our published review guide." },
  { icon: Trophy, t: "Esports Desk", b: "Follows local and international leagues, match days, rosters and tournaments." },
  { icon: BookOpen, t: "Guides Team", b: "Writes walkthroughs, builds and how-tos for the games Filipinos play most." },
  { icon: Gamepad2, t: "Features & Culture", b: "Tells long-form stories about the people, cafés and creators behind PH gaming." },
  { icon: Users, t: "Community & Social", b: "Runs our newsletter and social channels, and listens to what readers want next." },
];

export function AboutPage() {
  return <div className="gp-page gp-info">
    <InfoHero kicker="ABOUT GAMERSPINAS" title="FOR FILIPINO GAMERS." lime="BY FILIPINO GAMERS." text="GamersPinas is the Philippines' home for gaming news, reviews, features, esports and guides — a publication built by players, for players." />
    <section className="gp-paper gp-info-band"><div className="gp-wrap gp-info-split">
      <div><h2 className="gp-display">OUR STORY</h2></div>
      <div className="gp-info-prose">
        <p>Filipinos are some of the most passionate gamers in the world, yet most gaming coverage is written far from home. GamersPinas started to change that: a place where the stories, prices, servers, teams and communities of the Philippines come first.</p>
        <p>From the latest releases and patch notes to MPL match days and late-night computer-shop sessions, we cover gaming the way Filipino players actually live it — on PC, console and mobile.</p>
      </div>
    </div></section>
    <section className="gp-wrap gp-info-section"><h2 className="gp-display gp-info-title">WHAT WE COVER</h2>
      <div className="gp-info-grid">{pillars.map(({ icon: I, t, b }) => <div key={t} className="gp-info-card"><I aria-hidden="true" /><h3>{t}</h3><p>{b}</p></div>)}</div>
    </section>
    <section className="gp-wrap gp-info-section"><h2 className="gp-display gp-info-title">WHAT WE STAND FOR</h2>
      <div className="gp-info-grid gp-info-grid-3">{values.map(({ icon: I, t, b }) => <div key={t} className="gp-info-card"><I aria-hidden="true" /><h3>{t}</h3><p>{b}</p></div>)}</div>
    </section>
    <section id="team" className="gp-info-team"><div className="gp-wrap gp-info-team-inner">
      <div className="gp-info-team-art"><img src={hero.url} alt="Filipino esports team celebrating on stage" loading="lazy" /></div>
      <div><p className="gp-kicker">OUR TEAM</p><h2 className="gp-display gp-info-title">THE CREW BEHIND <span className="gp-highlight">THE COVERAGE</span></h2>
        <p className="gp-info-lede">A small team of Filipino writers, editors and players, organised into desks so every beat gets the attention it deserves.</p>
        <div className="gp-info-team-list">{team.map(({ icon: I, t, b }) => <div key={t}><I aria-hidden="true" /><div><h3>{t}</h3><p>{b}</p></div></div>)}</div>
      </div>
    </div></section>
    <section className="gp-wrap gp-info-cta"><h2 className="gp-display">READY TO PLAY?</h2><div><Link to="/blogs" search={{ q: "", category: "" }} className="gp-button">Read the latest news</Link><Link to="/guides" className="gp-button gp-button-ghost">Browse guides</Link></div></section>
  </div>;
}

type Clause = [string, string[]];
function Legal({ kicker, title, lime, intro, clauses }: { kicker: string; title: string; lime: string; intro: string; clauses: Clause[] }) {
  return <div className="gp-page gp-info">
    <InfoHero kicker={kicker} title={title} lime={lime} text={intro} />
    <section className="gp-paper gp-info-band"><div className="gp-wrap gp-legal">
      <nav className="gp-legal-toc" aria-label="On this page"><p>ON THIS PAGE</p>{clauses.map(([h], i) => <a key={h} href={`#s${i + 1}`}>{String(i + 1).padStart(2, "0")} {h}</a>)}</nav>
      <div className="gp-info-prose"><p className="gp-legal-updated">Last updated: {UPDATED}</p>
        {clauses.map(([h, ps], i) => <section key={h} id={`s${i + 1}`}><h2>{String(i + 1).padStart(2, "0")}. {h}</h2>{ps.map((p) => <p key={p}>{p}</p>)}</section>)}
      </div>
    </div></section>
  </div>;
}

export function PrivacyPage() {
  return <Legal kicker="LEGAL" title="PRIVACY" lime="POLICY" intro="How GamersPinas collects, uses and protects your information when you read our site or join our newsletter." clauses={[
    ["Who we are", ["GamersPinas is an online gaming publication based in the Philippines. This policy explains how we handle personal information in line with the Philippine Data Privacy Act of 2012 (Republic Act No. 10173)."]],
    ["Information we collect", ["Newsletter: when you subscribe, we collect your email address.", "Usage data: like most websites, we receive basic technical information such as your browser type, device, pages visited and approximate location, which helps us understand what readers enjoy.", "We do not ask for or knowingly collect sensitive personal information."]],
    ["How we use it", ["To send the newsletters you signed up for, to improve our coverage and site performance, and to keep the site secure. We never sell your personal information."]],
    ["Cookies", ["We use cookies and similar technologies to keep the site working and to measure readership. You can block or delete cookies in your browser settings; some features may not work as expected if you do."]],
    ["Third-party services", ["We rely on trusted providers for hosting, email delivery and analytics. Links and embeds (for example YouTube or social media posts) are governed by those services' own privacy policies."]],
    ["How long we keep data", ["We keep your email address until you unsubscribe. Usage data is kept only as long as needed for the purposes above."]],
    ["Your rights", ["You may ask to access, correct or delete your personal information, object to its processing, or withdraw consent at any time. Every newsletter includes an unsubscribe link."]],
    ["Children", ["GamersPinas is intended for a general audience. We do not knowingly collect personal information from children under 13 without parental consent."]],
    ["Changes and contact", [`We may update this policy from time to time; the date above shows the latest version. For privacy questions or requests, email ${EMAIL}.`]],
  ]} />;
}

export function TermsPage() {
  return <Legal kicker="LEGAL" title="TERMS OF" lime="SERVICE" intro="The rules for using GamersPinas. By reading our site or subscribing to our newsletter, you agree to these terms." clauses={[
    ["Using GamersPinas", ["You may read, share links to and enjoy our content for personal, non-commercial use. Please don't misuse the site, attempt to disrupt it, or access it through automated means that place an unreasonable load on it."]],
    ["Our content", ["Articles, reviews, guides, graphics and the GamersPinas name and logo belong to GamersPinas unless stated otherwise. You may quote short excerpts with a credit and link back; republishing full articles requires our written permission.", "Game titles, screenshots, logos and trademarks belong to their respective owners and are used for news, review and commentary purposes."]],
    ["Opinions and accuracy", ["Reviews and features reflect the honest opinions of our writers. We work hard to be accurate, but news can change quickly, so content is provided as-is and may contain errors we will correct when found."]],
    ["Sponsored content and links", ["Sponsored posts and partnerships are always clearly labelled. Some links may go to third-party sites we do not control, and we are not responsible for their content or practices."]],
    ["Newsletter", ["By subscribing you agree to receive emails from GamersPinas. You can unsubscribe at any time using the link in every email."]],
    ["Limitation of liability", ["To the extent allowed by law, GamersPinas is not liable for any loss or damage arising from your use of the site or reliance on its content."]],
    ["Governing law", ["These terms are governed by the laws of the Republic of the Philippines."]],
    ["Changes and contact", [`We may update these terms; continued use of the site means you accept the latest version. Questions? Email ${EMAIL}.`]],
  ]} />;
}
