import type { ReactNode } from "react";
import { useTemplate } from "@/core/useTemplate";

export type LegalSection = {
  heading: string;
  body: ReactNode;
};

export function LegalPage({
  eyebrow,
  title,
  updated,
  intro,
  sections,
}: {
  eyebrow: string;
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}) {
  const { Header, Footer } = useTemplate();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <article className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
          <div className="max-w-3xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-charcoal-light">
              {eyebrow}
            </p>
            <h1 className="mt-4 text-4xl font-bold tracking-[-0.02em] text-foreground sm:text-5xl">
              {title}
            </h1>
            <p className="mt-3 text-[12px] uppercase tracking-[0.12em] text-muted-foreground">
              Last updated: {updated}
            </p>
            <p className="mt-8 text-base leading-relaxed text-foreground/80">{intro}</p>

            <div className="mt-12 space-y-10">
              {sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="text-xl font-semibold text-foreground">{section.heading}</h2>
                  <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-foreground/75">
                    {section.body}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
