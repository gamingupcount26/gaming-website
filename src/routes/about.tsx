import { createFileRoute, Link } from "@tanstack/react-router";
import {
  TrendingUp,
  Briefcase,
  Lightbulb,
  ShieldCheck,
  Target,
  Eye,
  Users,
  Settings,
} from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import teamPhoto from "@/assets/upcount-team.jpg.asset.json";
import founderPhoto from "@/assets/founder-ryan-framed.png.asset.json";
import automateWithAiPhoto from "@/assets/automate-with-ai.jpg.asset.json";
import organizePhoto from "@/assets/organize-business-operations.png.asset.json";
import supportPhoto from "@/assets/support-daily-execution.jpg.asset.json";
import buildForGrowthPhoto from "@/assets/build-for-growth.jpg.asset.json";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Upcount Online" },
      {
        name: "description",
        content:
          "Upcount Online is a Knowledge Process Outsourcing partner helping SMEs grow smarter, leaner, and faster through outsourcing, automation, and AI-powered solutions.",
      },
      { property: "og:title", content: "About — Upcount Online" },
      {
        property: "og:description",
        content:
          "Your 24/7 digital transformation partner for marketing, finance, HR, operations, and business support.",
      },
    ],
  }),
  component: AboutPage,
});

function WorkCard({
  n,
  icon: Icon,
  title,
  body,
  image,
  imageAlt,
  imagePosition = "center",
}: {
  n: string;
  icon: React.ElementType;
  title: string;
  body: string;
  image?: { url: string };
  imageAlt?: string;
  imagePosition?: "center" | "top";
}) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-ink bg-background">
      <div className="flex items-start justify-between p-5">
        <span className="text-2xl font-black text-ink">{n}</span>
        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/20 text-ink">
          <Icon className="h-5 w-5" />
        </span>
      </div>
      <div className="mx-5 flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl border border-dashed border-ink/20 bg-paper">
        {image ? (
          <img
            src={image.url}
            alt={imageAlt || title}
            className={`h-full w-full object-cover ${imagePosition === "top" ? "object-top" : ""}`}
            loading="lazy"
          />
        ) : (
          <span className="text-sm font-medium text-charcoal-light/60">Add photo</span>
        )}
      </div>
      <div className="p-5">
        <h3 className="text-base font-bold uppercase tracking-wide text-ink">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-charcoal-light">{body}</p>
      </div>
    </div>
  );
}

function AboutPage() {
  const differentiators = [
    {
      icon: TrendingUp,
      title: "Reduce operational costs",
      body: "We help you streamline workflows and eliminate waste so resources go further.",
    },
    {
      icon: Briefcase,
      title: "Increase productivity",
      body: "Skilled offshore professionals and smart systems let your team focus on high-impact work.",
    },
    {
      icon: Lightbulb,
      title: "Automate repetitive processes",
      body: "We identify manual tasks that can be handled by automation, saving hours every week.",
    },
    {
      icon: ShieldCheck,
      title: "Improve decision-making",
      body: "Clear data, clean reporting, and actionable insights replace guesswork with confidence.",
    },
  ];

  const values = [
    {
      icon: Target,
      title: "Mission driven",
      body: "We focus on creating digital and business solutions that make a real difference in people's lives and help organizations move forward.",
    },
    {
      icon: Users,
      title: "User centered",
      body: "Every project begins by understanding the needs, challenges, and goals of the people who will ultimately use the solution.",
    },
    {
      icon: Settings,
      title: "Innovation first",
      body: "We embrace new technologies, creative thinking, and modern approaches to solve complex business problems and create better outcomes.",
    },
  ];

  const workCards = [
    {
      n: "01",
      icon: Settings,
      title: "Organize business operations",
      body: "Streamline workflows into clear, repeatable systems so your team knows exactly what to do next.",
      image: organizePhoto,
      imageAlt: "Team member organizing business operations on a laptop",
    },
    {
      n: "02",
      icon: Lightbulb,
      title: "Automate with AI",
      body: "Use smart tools and AI to handle repetitive work, freeing your team to focus on high-impact decisions.",
      image: automateWithAiPhoto,
      imageAlt: "Team member working with AI-powered systems",
    },
    {
      n: "03",
      icon: Users,
      title: "Support daily execution",
      body: "Provide reliable digital operators who keep systems running and help your business operate smoothly every day.",
      image: supportPhoto,
      imageAlt: "Team supporting daily operations in a training session",
    },
    {
      n: "04",
      icon: TrendingUp,
      title: "Build for growth",
      body: "Create scalable foundations that let your business grow without adding unnecessary complexity.",
      image: buildForGrowthPhoto,
      imageAlt: "Team member presenting growth strategy",
      imagePosition: "top" as const,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 pt-32 sm:pt-40 pb-10">
        <div className="flex items-center gap-3 text-charcoal-light">
          <span className="h-px w-10 bg-charcoal-light/40" />
          <span className="text-xs font-semibold tracking-[0.2em]">ABOUT UPCOUNT ONLINE</span>
        </div>
        <h1 className="mt-4 text-4xl sm:text-6xl font-black tracking-tight text-ink leading-[0.95]">
          Your E-commerce
          <br />
          Digital Operations Partner.
        </h1>
        <p className="mt-6 max-w-2xl text-base sm:text-lg text-charcoal-light leading-relaxed">
          Upcount Online is a digital operations partner helping e-commerce businesses operate
          smarter through specialized expertise, practical technology, and integrated business
          support.
        </p>
        <p className="mt-4 max-w-2xl text-base sm:text-lg text-charcoal-light leading-relaxed">
          We bring together marketing analytics, finance and bookkeeping, AI automation, and
          cybersecurity to help businesses improve performance, gain financial clarity, streamline
          operations, and protect their digital assets.
        </p>
        <p className="mt-4 max-w-2xl text-base sm:text-lg text-charcoal-light leading-relaxed">
          Our goal is simple: make business operations easier to manage, understand, and scale.
        </p>
        <p className="mt-4 max-w-2xl text-base sm:text-lg text-charcoal-light leading-relaxed">
          We believe technology should solve real business problems, not create unnecessary
          complexity.
        </p>
      </section>

      <section className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 pb-16">
        <div className="flex items-center gap-3 text-charcoal-light mb-8">
          <span className="h-px w-10 bg-charcoal-light/40" />
          <span className="text-xs font-semibold tracking-[0.2em]">WHAT MAKES US DIFFERENT</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {differentiators.map(({ icon: Icon, title, body }) => (
            <div key={title} className="rounded-2xl border border-border bg-paper p-6">
              <Icon className="h-5 w-5 text-terracotta" />
              <h3 className="mt-4 text-base font-bold text-ink">{title}</h3>
              <p className="mt-2 text-sm text-charcoal-light leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-paper">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 py-16 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-charcoal-light">OUR STORY</p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-ink leading-tight">
              From accounting services to a broader mission.
            </h2>
            <p className="mt-4 text-base text-charcoal-light leading-relaxed">
              Upcount Online began when the founders saw an opportunity to expand beyond traditional
              full accounting services. What started as a conversation between Mitch and Ryan Paolo
              about building their own business grew into a shared mission: to combine business
              expertise, technology, outsourcing, and innovation to help businesses operate more
              efficiently.
            </p>
            <p className="mt-4 text-base text-charcoal-light leading-relaxed">
              On January 4, 2021, the company was formally legalized. Since then, Upcount Online has
              continued developing its vision beyond accounting into digital transformation,
              outsourcing, marketing, automation, technology, and business support.
            </p>
          </div>
          <div className="overflow-hidden rounded-3xl border border-border">
            <img
              src={teamPhoto.url}
              alt="The Upcount Online team"
              className="w-full aspect-[4/3] object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="rounded-2xl border border-border bg-paper p-8">
            <div className="flex items-center gap-3 text-charcoal-light mb-4">
              <Target className="h-5 w-5 text-terracotta" />
              <span className="text-xs font-semibold tracking-[0.2em]">OUR MISSION</span>
            </div>
            <p className="text-base text-charcoal-light leading-relaxed">
              Create practical digital and business solutions that make a meaningful difference in
              the way organizations operate, helping business owners achieve greater efficiency,
              clarity, and growth.
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-paper p-8">
            <div className="flex items-center gap-3 text-charcoal-light mb-4">
              <Eye className="h-5 w-5 text-terracotta" />
              <span className="text-xs font-semibold tracking-[0.2em]">OUR VISION</span>
            </div>
            <p className="text-base text-charcoal-light leading-relaxed">
              To become a trusted digital transformation and outsourcing partner for businesses by
              combining people, technology, data, and innovation into practical solutions that
              create measurable results.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-paper">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 py-16">
          <div className="flex items-center gap-3 text-charcoal-light mb-8">
            <span className="h-px w-10 bg-charcoal-light/40" />
            <span className="text-xs font-semibold tracking-[0.2em]">OUR VALUES</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {values.map(({ icon: Icon, title, body }) => (
              <div key={title} className="rounded-2xl border border-border bg-background p-6">
                <Icon className="h-5 w-5 text-terracotta" />
                <h3 className="mt-4 text-base font-bold text-ink">{title}</h3>
                <p className="mt-2 text-sm text-charcoal-light leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 py-16 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div className="order-2 lg:order-1 flex items-center justify-center">
          <div className="w-full max-w-[360px] aspect-square rounded-full overflow-hidden">
            <img
              src={founderPhoto.url}
              alt="Ryan Paolo, CEO and Founder of Upcount Online"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <p className="text-xs font-semibold tracking-[0.2em] text-charcoal-light">
            MEET OUR FOUNDER
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <h2 className="text-3xl sm:text-4xl font-bold text-ink leading-tight">
              Ryan Paolo, MBA
            </h2>
            <a
              href="https://www.linkedin.com/in/ryanpaolodx/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Ryan Paolo on LinkedIn"
              className="inline-flex items-center gap-2 rounded-full border border-brand-blue/30 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-blue transition-colors hover:bg-brand-blue hover:text-background"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-3.5 w-3.5"
                aria-hidden="true"
              >
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              LinkedIn
            </a>
          </div>
          <p className="mt-2 text-sm font-semibold text-terracotta">CEO / Founder</p>
          <p className="mt-4 text-base text-charcoal-light leading-relaxed">
            Ryan Paolo is the founder and CEO of Upcount Online.
          </p>
          <ul className="mt-4 space-y-2 text-base text-charcoal-light leading-relaxed list-disc list-inside">
            <li>Masters in Business Administration</li>
            <li>Certified Digital Transformation Professional</li>
            <li>Certified in Digital Marketing</li>
            <li>Licensed OIC-NW</li>
            <li>Licensed GMDSS Radio Operator</li>
            <li>Certified Medical First Aid (MEFA)</li>
          </ul>
        </div>
      </section>

      <section className="border-t border-border bg-paper">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 py-16">
          <div className="flex items-center gap-3 text-charcoal-light mb-8">
            <span className="h-px w-10 bg-charcoal-light/40" />
            <span className="text-xs font-semibold tracking-[0.2em]">OUR APPROACH</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-border bg-background p-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-cream text-sm font-bold">
                1
              </span>
              <h3 className="mt-4 text-base font-bold text-ink">Understand the business</h3>
              <p className="mt-2 text-sm text-charcoal-light leading-relaxed">
                We start by learning your operations, challenges, and goals before recommending any
                solution.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-background p-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-cream text-sm font-bold">
                2
              </span>
              <h3 className="mt-4 text-base font-bold text-ink">Build practical systems</h3>
              <p className="mt-2 text-sm text-charcoal-light leading-relaxed">
                We design and implement solutions that are scalable, results-oriented, and easy to
                use.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-background p-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-cream text-sm font-bold">
                3
              </span>
              <h3 className="mt-4 text-base font-bold text-ink">Measure and improve</h3>
              <p className="mt-2 text-sm text-charcoal-light leading-relaxed">
                We track outcomes, refine processes, and continuously look for ways to create more
                value.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 py-16">
        <div className="rounded-3xl bg-ink p-10 sm:p-14 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-cream leading-tight">
            Ready to work smarter?
          </h2>
          <p className="mt-4 mx-auto max-w-2xl text-base sm:text-lg text-cream/80 leading-relaxed">
            Whether you need specialized support, automation, digital marketing, financial services,
            customer support, or full digital transformation, Upcount Online is here to help.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/contact"
              className="rounded-full bg-cream px-8 py-3 text-sm font-semibold text-ink hover:bg-terracotta hover:text-cream transition-colors"
            >
              Work with us
            </Link>
            <Link
              to="/blogs"
              className="rounded-full border border-cream/30 bg-transparent px-8 py-3 text-sm font-semibold text-cream hover:border-cream transition-colors"
            >
              Read the blog
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-paper">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 py-16">
          <div className="flex items-center gap-3 text-charcoal-light mb-4">
            <span className="h-px w-10 bg-charcoal-light/40" />
            <span className="text-xs font-semibold tracking-[0.2em]">WHAT WE DO</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-ink leading-tight mb-4">
            A glimpse into how we work.
          </h2>
          <p className="max-w-2xl text-base text-charcoal-light leading-relaxed mb-10">
            From daily operations to strategic projects, these snapshots show the systems,
            collaboration, and results behind every client partnership.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {workCards.map((card) => (
              <WorkCard key={card.n} {...card} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
