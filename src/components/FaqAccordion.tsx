import { useState } from "react";
import { ChevronDown } from "lucide-react";

export type Faq = { question: string; answer: string };

export function FaqAccordion({ faqs }: { faqs: Faq[] }) {
  const [open, setOpen] = useState<number | null>(0);
  if (!faqs?.length) return null;

  return (
    <div className="faq-accordion space-y-3">
      {faqs.map((f, i) => {
        const isOpen = open === i;
        const panelId = `faq-panel-${i}`;
        return (
          <div key={i} className="faq-accordion-item overflow-hidden rounded-xl border">
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              aria-controls={panelId}
              className="faq-accordion-trigger flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
            >
              <span className="text-base font-semibold sm:text-lg">{f.question}</span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 opacity-60 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
              />
            </button>
            <div
              id={panelId}
              className="grid transition-all duration-300 ease-out"
              style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
            >
              <div className="overflow-hidden">
                <div
                  className="prose-editor faq-accordion-answer px-5 pb-5 text-sm leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: f.answer }}
                />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
