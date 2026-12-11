import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { CountUp } from "@/components/CountUp";
import { formatDate } from "@/lib/utils";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import orb from "@/assets/hero-orb.mp4.asset.json";
import teamHighFive from "@/assets/IMG_3432.jpg.asset.json";
import teamGroup from "@/assets/IMG_3399.jpg.asset.json";
import teamTraining from "@/assets/IMG_4378.jpg.asset.json";
import teamMeeting from "@/assets/DSC_4816.jpg.asset.json";
import teamConference from "@/assets/DSC_4776.jpg.asset.json";
import teamPresentation from "@/assets/DSC_4852.jpg.asset.json";
import teamOffice from "@/assets/DSC_4886.jpg.asset.json";
import ebookBanner from "@/assets/AI_Automation_Cybersecurity_Book_Cover.png.asset.json";
import iconMarketingAnalytics from "@/assets/icon-marketing-analytics.png.asset.json";
import iconFinanceBookkeeping from "@/assets/icon-finance-bookkeeping-v2.png.asset.json";
import iconAiAutomation from "@/assets/icon-ai-automation.png.asset.json";
import iconCybersecurity from "@/assets/icon-cybersecurity.png.asset.json";
import iconQuickBooks from "@/assets/tools/quickbooks.svg";
import iconXero from "@/assets/tools/xero.svg";
import iconSlack from "@/assets/tools/slack.svg";
import iconNotion from "@/assets/tools/notion.svg";
import iconHubSpot from "@/assets/tools/hubspot.svg";
import iconShopify from "@/assets/tools/shopify.svg";
import iconStripe from "@/assets/tools/stripe.svg";
import iconAsana from "@/assets/tools/asana.svg";
import iconSalesforce from "@/assets/tools/salesforce.svg";
import iconTrello from "@/assets/tools/trello.svg";
import iconZapier from "@/assets/tools/zapier.svg";
import iconSquare from "@/assets/tools/square.svg";

const TOOLS = [
  { name: "QuickBooks", icon: iconQuickBooks },
  { name: "Xero", icon: iconXero },
  { name: "Slack", icon: iconSlack },
  { name: "Notion", icon: iconNotion },
  { name: "HubSpot", icon: iconHubSpot },
  { name: "Shopify", icon: iconShopify },
  { name: "Stripe", icon: iconStripe },
  { name: "Asana", icon: iconAsana },
  { name: "Salesforce", icon: iconSalesforce },
  { name: "Trello", icon: iconTrello },
  { name: "Zapier", icon: iconZapier },
  { name: "Square", icon: iconSquare },
];

const GALLERY: { url: string; alt: string }[] = [
  {
    url: teamHighFive.url,
    alt: "Upcount Online team celebrating with a high five around the office table",
  },
  { url: teamGroup.url, alt: "The Upcount Online team together in front of the office world map" },
  { url: teamTraining.url, alt: "Upcount Online team members during an office training session" },
  { url: teamMeeting.url, alt: "Team discussion around the conference table" },
  { url: teamConference.url, alt: "Upcount Online team seated together in the meeting room" },
  { url: teamPresentation.url, alt: "Team member presenting workflow ideas on a screen" },
  { url: teamOffice.url, alt: "Team members at the Upcount Online office reception" },
];

import type { HomePageData } from "@/core/contracts";

const FALLBACK_POSTS = [
  {
    title: "How to read your own numbers",
    tag: "Finance",
    img: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "A one-page operating plan",
    tag: "Operations",
    img: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Pricing without the guesswork",
    tag: "Strategy",
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Hiring your first five people",
    tag: "Team",
    img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80",
  },
];

const TOPICS = [
  {
    n: "01",
    title: "Marketing Analytics",
    text: "Understand your marketing performance, track important metrics, and turn data into better business decisions.",
    icon: (
      <img
        src={iconMarketingAnalytics.url}
        alt=""
        aria-hidden="true"
        className="h-10 w-10"
        loading="lazy"
      />
    ),
  },
  {
    n: "02",
    title: "Finance & Bookkeeping",
    text: "Keep your financial records organized, improve financial visibility, and make better-informed business decisions.",
    icon: (
      <img
        src={iconFinanceBookkeeping.url}
        alt=""
        aria-hidden="true"
        className="h-10 w-10"
        loading="lazy"
      />
    ),
  },
  {
    n: "03",
    title: "AI & Automation",
    text: "Reduce repetitive tasks, connect business systems, and streamline workflows through practical AI and automation.",
    icon: (
      <img
        src={iconAiAutomation.url}
        alt=""
        aria-hidden="true"
        className="h-10 w-10"
        loading="lazy"
      />
    ),
  },
  {
    n: "04",
    title: "Cybersecurity",
    text: "Protect business systems, customer information, and digital assets through stronger cybersecurity practices.",
    icon: (
      <img
        src={iconCybersecurity.url}
        alt=""
        aria-hidden="true"
        className="h-10 w-10"
        loading="lazy"
      />
    ),
  },
];

export function DefaultHome({ data }: { data: HomePageData }) {
  const posts = data.latestPosts;
  const railRef = useRef<HTMLDivElement>(null);
  const [ebookOpen, setEbookOpen] = useState(false);

  const cards = posts.length
    ? posts.map((b) => ({
        title: b.title,
        tag: b.category,
        img: b.featured_image,
        slug: b.slug as string | undefined,
        date: b.published_at,
      }))
    : FALLBACK_POSTS.map((p) => ({ ...p, slug: undefined as string | undefined, date: undefined }));

  const scrollRail = (dir: -1 | 1) => {
    railRef.current?.scrollBy({
      left: dir * Math.min(600, window.innerWidth * 0.7),
      behavior: "smooth",
    });
  };

  useEffect(() => {
    const el = railRef.current;
    if (!el) return;
    let down = false,
      startX = 0,
      startLeft = 0,
      moved = false;

    const onWheel = (e: WheelEvent) => {
      if (!e.shiftKey && Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      const raw = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      const dy = raw * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 100 : 1);
      if (!dy) return;
      e.preventDefault();
      el.scrollLeft += dy;
    };
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "touch" || e.button !== 0) return;
      down = true;
      moved = false;
      startX = e.clientX;
      startLeft = el.scrollLeft;
      el.style.cursor = "grabbing";
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 4) moved = true;
      if (moved) el.scrollLeft = startLeft - dx;
    };
    const onUp = () => {
      if (!down) return;
      down = false;
      el.style.cursor = "";
    };
    const onClick = (e: MouseEvent) => {
      if (moved) {
        e.preventDefault();
        e.stopPropagation();
      }
      moved = false;
    };
    const onDragStart = (e: Event) => e.preventDefault();

    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    el.addEventListener("click", onClick, true);
    el.addEventListener("dragstart", onDragStart);
    return () => {
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      el.removeEventListener("click", onClick, true);
      el.removeEventListener("dragstart", onDragStart);
    };
  }, [cards.length]);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-white pt-32 pb-16 sm:pt-40 lg:pt-44">
        <h1 className="wordmark-gradient relative z-10 mx-auto w-full max-w-[1280px] px-5 text-center font-wordmark text-[13vw] font-bold uppercase leading-[0.9] tracking-normal sm:whitespace-nowrap sm:px-8 sm:text-[min(9.25vw,7.6rem)] lg:px-10">
          {siteConfig.name}
        </h1>

        {/* Live AI orb */}
        <div className="relative z-10 mx-auto mt-8 w-full max-w-[720px]">
          <video
            src={orb.url}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            aria-hidden="true"
            className="pointer-events-none mx-auto w-full mix-blend-multiply"
            style={{
              maskImage: "radial-gradient(circle at 50% 50%, #000 46%, transparent 68%)",
              WebkitMaskImage: "radial-gradient(circle at 50% 50%, #000 46%, transparent 68%)",
            }}
          />
        </div>

        {/* Moving text band at the bottom of the hero */}
        <div className="relative z-20 mt-6 overflow-hidden bg-brand-blue py-3 sm:mt-8">
          <div className="marquee-track flex w-max whitespace-nowrap">
            {Array.from({ length: 2 }).map((_, r) => (
              <div key={r} className="flex items-center gap-10">
                {Array.from({ length: 8 }).map((_, i) => (
                  <span
                    key={i}
                    className="text-[13px] font-bold uppercase tracking-[0.08em] text-background sm:text-base"
                  >
                    We keep business simple, clear, and easy to run.
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="border-t border-border" />

      {/* Intro */}
      <section className="pt-20 pb-24">
        <Reveal className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-16">
            <div className="max-w-2xl">
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-charcoal-light sm:text-xs">
                Make Business Simpler. Make Growth Smarter.
              </p>
              <h2 className="mt-5 text-4xl font-semibold leading-[1.05] tracking-[-0.03em] text-ink sm:text-5xl lg:text-6xl">
                {siteConfig.tagline}
              </h2>
              <p className="mt-6 text-base leading-relaxed text-charcoal-light sm:text-lg">
                {siteConfig.description}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/blogs"
                  className="inline-flex items-center rounded-full bg-ink px-8 py-4 text-[13px] font-medium uppercase tracking-[0.12em] text-background transition-opacity hover:opacity-85"
                >
                  Read Our Blog
                </Link>
                <a
                  href="https://contact.upcount.online"
                  className="inline-flex items-center rounded-full border border-ink bg-transparent px-8 py-4 text-[13px] font-medium uppercase tracking-[0.12em] text-ink transition-colors hover:bg-ink hover:text-background"
                >
                  Work With Us
                </a>
              </div>
            </div>

            <div className="flex items-start lg:justify-end lg:pt-10">
              <h2 className="text-5xl font-bold uppercase leading-[0.92] tracking-[-0.03em] text-ink sm:text-6xl lg:text-7xl">
                A glimpse
                <br />
                at our
                <br />
                work
              </h2>
            </div>
          </div>
        </Reveal>

        <div className="relative mx-auto mt-10 max-w-[1280px]">
          <div
            ref={railRef}
            className="flex cursor-grab select-none items-start gap-4 overflow-x-auto px-5 pb-4 sm:gap-5 sm:px-8 lg:px-10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {GALLERY.map((g, i) => (
              <Reveal key={i} className="shrink-0" delay={Math.min(i, 4) * 90} distance={40}>
                <div className="group relative aspect-[4/3] w-[62vw] overflow-hidden rounded-2xl bg-cream shadow-sm ring-1 ring-border sm:w-[36vw] lg:w-[23vw]">
                  <img
                    src={g.url}
                    alt={g.alt}
                    loading="lazy"
                    draggable={false}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <span className="absolute bottom-4 left-4 translate-y-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-background opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    {g.alt}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>

          <button
            onClick={() => scrollRail(-1)}
            aria-label="Previous"
            className="absolute left-3 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-border bg-background/90 text-ink shadow-sm backdrop-blur transition-colors hover:bg-cream sm:grid sm:left-5"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            onClick={() => scrollRail(1)}
            aria-label="Next"
            className="absolute right-3 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-border bg-background/90 text-ink shadow-sm backdrop-blur transition-colors hover:bg-cream sm:grid sm:right-5"
          >
            <ArrowRight className="h-4 w-4" />
          </button>

          <div className="mt-8 flex items-center justify-between px-5 sm:px-8 lg:px-10">
            <p className="text-[11px] uppercase tracking-[0.14em] text-charcoal-light">
              {!data.loading && posts.length === 0
                ? "Sample articles — publish a post to replace these"
                : "Latest articles"}
            </p>
            <div className="flex gap-2 sm:hidden">
              <button
                onClick={() => scrollRail(-1)}
                aria-label="Previous"
                className="grid h-10 w-10 place-items-center rounded-full border border-border text-ink transition-colors hover:bg-cream"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                onClick={() => scrollRail(1)}
                aria-label="Next"
                className="grid h-10 w-10 place-items-center rounded-full border border-border text-ink transition-colors hover:bg-cream"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-t border-border py-24">
        <Reveal className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-charcoal-light">
              The Team Behind Better E-commerce Operations
            </p>
            <div>
              <h2 className="max-w-2xl text-2xl font-semibold leading-[1.25] tracking-[-0.02em] text-ink sm:text-3xl">
                The Team Behind Better E-commerce Operations.
              </h2>
              <div className="mt-6 max-w-2xl space-y-5 text-base leading-relaxed text-charcoal-light sm:text-lg">
                <p>
                  We bring together skilled professionals, business expertise, and modern technology
                  to support the essential operations behind growing e-commerce businesses.
                </p>
                <p>
                  From financial management and marketing analytics to AI automation and
                  cybersecurity, our team works as an extension of your business.
                </p>
                <p>
                  One strategic partner. Four essential capabilities. Better business operations.
                </p>
              </div>

              <div className="mt-16 grid grid-cols-1 divide-y divide-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                {[
                  { n: 40, label: "Businesses Supported" },
                  { n: 30, label: "Markets & Regions" },
                  { n: 39, label: "Revenue & Operations Specialists" },
                ].map((s, i) => (
                  <div
                    key={s.label}
                    className={`py-8 text-center sm:py-0 ${i === 0 ? "sm:pr-8" : i === 2 ? "sm:pl-8" : "sm:px-8"}`}
                  >
                    <div className="text-5xl font-semibold tracking-[-0.04em] text-ink sm:text-6xl">
                      <CountUp to={s.n} suffix="+" />
                    </div>
                    <p className="mt-3 text-[11px] font-medium uppercase tracking-[0.16em] text-charcoal-light">
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Business tools marquee */}
        <div className="relative mt-20 overflow-hidden bg-brand-blue py-7">
          <div className="marquee-track flex w-max items-center whitespace-nowrap">
            {Array.from({ length: 2 }).map((_, r) => (
              <div key={r} className="flex items-center gap-16 px-6 sm:gap-20 sm:px-8">
                {TOOLS.map((tool) => (
                  <img
                    key={`${r}-${tool.name}`}
                    src={tool.icon}
                    alt={tool.name}
                    title={tool.name}
                    className="h-8 w-auto px-2 opacity-90 sm:h-10"
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What we write about */}
      <section className="border-t border-border py-24">
        <Reveal className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-charcoal-light">
                What We Cover
              </p>
              <p className="mt-5 max-w-xs text-base leading-relaxed text-charcoal-light">
                Four essential capabilities that help e-commerce businesses operate and grow.
              </p>
            </div>
            <div className="divide-y divide-border border-t border-border">
              {TOPICS.map((t) => (
                <div
                  key={t.n}
                  className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-6 gap-y-3 py-7 sm:grid-cols-[auto_minmax(0,1fr)_minmax(0,1.4fr)]"
                >
                  <span className="text-[11px] font-medium tracking-[0.16em] text-charcoal-light">
                    {t.n}
                  </span>
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center justify-center rounded-md text-brand-blue">
                      {t.icon}
                    </span>
                    <h3 className="text-xl font-semibold tracking-tight text-ink">{t.title}</h3>
                  </div>
                  <p className="col-span-2 text-sm leading-relaxed text-charcoal-light sm:col-span-1">
                    {t.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* Ebook */}
      <section className="border-t border-border py-24">
        <Reveal className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-charcoal-light">
            Ebook
          </p>
          <div className="mt-8 overflow-hidden rounded-3xl ring-1 ring-border">
            <img
              src={ebookBanner.url}
              alt="AI Automation and Cybersecurity: The Future of E-Commerce by Ryan Paolo"
              loading="lazy"
              className="h-auto w-full"
            />
          </div>
          <div className="mt-8 flex justify-center">
            <Button
              onClick={() => setEbookOpen(true)}
              className="rounded-full border border-ink bg-transparent px-8 py-6 text-[13px] font-medium uppercase tracking-[0.12em] text-ink transition-colors hover:bg-ink hover:text-background"
            >
              Download the Free Guide
            </Button>
          </div>
        </Reveal>
      </section>

      <Dialog open={ebookOpen} onOpenChange={setEbookOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
          <DialogHeader>
            <DialogTitle>Download the Free Guide</DialogTitle>
            <DialogDescription>
              Fill in your details and we&apos;ll send the guide to your inbox.
            </DialogDescription>
          </DialogHeader>
          <form
            className="mt-4 grid gap-5"
            onSubmit={(e) => {
              e.preventDefault();
            }}
          >
            <div className="grid gap-2">
              <Label htmlFor="ebook-name">Full Name</Label>
              <Input id="ebook-name" placeholder="Juan Dela Cruz" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="ebook-email">Email Address</Label>
              <Input id="ebook-email" type="email" placeholder="juan@company.com" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="ebook-mobile">Mobile Number</Label>
              <Input id="ebook-mobile" type="tel" placeholder="+63 912 345 6789" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="ebook-address">Address</Label>
              <Input id="ebook-address" placeholder="Street, city, country" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="ebook-company">Company Name</Label>
              <Input id="ebook-company" placeholder="Your company (optional)" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="ebook-role">Job Title / Role</Label>
              <Input id="ebook-role" placeholder="e.g. Operations Manager" />
            </div>
            <Button
              type="submit"
              className="mt-2 w-full rounded-full bg-ink py-6 text-[13px] font-medium uppercase tracking-[0.12em] text-background transition-opacity hover:opacity-85"
            >
              Submit
            </Button>
          </form>
        </DialogContent>
      </Dialog>

      {/* Featured grid */}
      <section className="border-t border-border py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            <h2 className="text-5xl font-semibold uppercase leading-[0.9] tracking-[-0.04em] text-ink sm:text-7xl">
              Featured Blog<sup className="ml-1 align-super text-base tracking-normal">®</sup>
            </h2>
            <p className="max-w-xs text-[11px] uppercase leading-relaxed tracking-[0.14em] text-charcoal-light">
              Curated blog posts on operations, finance, and growth for small companies.
            </p>
          </Reveal>

          <Reveal delay={80} className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cards.slice(0, 8).map((c, i) => {
              const inner = (
                <>
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl bg-cream ring-1 ring-border">
                    {c.img ? (
                      <img
                        src={c.img}
                        alt={c.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                    ) : (
                      <div className="grid h-full w-full place-items-center text-xs uppercase tracking-[0.14em] text-charcoal-light">
                        No image
                      </div>
                    )}
                  </div>
                  <div className="mt-3 flex items-start justify-between gap-3 px-1">
                    <p className="min-w-0 truncate text-[11px] uppercase tracking-[0.12em] text-ink">
                      {c.title}
                    </p>
                    <p className="shrink-0 text-[11px] uppercase tracking-[0.12em] text-charcoal-light">
                      {c.tag}
                    </p>
                  </div>
                </>
              );
              return c.slug ? (
                <Link
                  key={i}
                  to="/blogs/$slug"
                  params={{ slug: c.slug }}
                  className="group block rounded-3xl p-2 transition-shadow duration-500 hover:shadow-lg hover:ring-1 hover:ring-border"
                >
                  {inner}
                </Link>
              ) : (
                <div key={i} className="group block rounded-3xl p-2">
                  {inner}
                </div>
              );
            })}
          </Reveal>

          <Reveal
            delay={120}
            className="mt-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
          >
            <p className="text-[11px] uppercase leading-relaxed tracking-[0.14em] text-charcoal-light">
              These are just a few highlights.
              <br />
              Browse the full archive.
            </p>
            <Link
              to="/blogs"
              className="inline-flex items-center gap-2 self-start rounded-full bg-ink px-6 py-3 text-[11px] font-medium uppercase tracking-[0.14em] text-background transition-opacity hover:opacity-85 sm:self-auto"
            >
              See all articles
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border px-5 py-28 sm:px-10">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="text-4xl font-semibold leading-[1.05] tracking-[-0.03em] text-ink sm:text-6xl">
            Let&apos;s make business simpler.
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-charcoal-light">
            Whether you&apos;re looking for a better way to operate, grow, or use technology,
            we&apos;d love to hear what you&apos;re working on.
          </p>
          <a
            href="https://contact.upcount.online"
            className="mt-10 inline-flex items-center rounded-full bg-ink px-8 py-4 text-[13px] font-medium uppercase tracking-[0.12em] text-background transition-opacity hover:opacity-85"
          >
            Connect With Us
          </a>
        </Reveal>
      </section>
    </>
  );
}

export default DefaultHome;
