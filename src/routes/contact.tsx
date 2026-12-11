import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, AtSign, MessageCircle, Handshake, Send, MapPin } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Upcount Online" },
      { name: "description", content: "Get in touch with Upcount Online. Partner with us, pitch a story, or ask a question about business operations, finance, and growth." },
      { property: "og:title", content: "Contact — Upcount Online" },
      { property: "og:description", content: "Partner, pitch a story, or get in touch with Upcount Online." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [type, setType] = useState("partnership");
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", company: "", city: "", message: "" });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`[${type.toUpperCase()}] ${form.company || form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nCompany: ${form.company}\nCity: ${form.city}\nType: ${type}\n\n${form.message}`
    );
    window.location.href = `mailto:hello@upcountonline.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  }

  const types = [
    { id: "partnership", label: "Partnership", icon: Handshake, desc: "Long-term content or brand partnership." },
    { id: "pitch", label: "Story pitch", icon: MessageCircle, desc: "Submit a case study or founder story." },
    { id: "consulting", label: "Consulting", icon: Mail, desc: "Ask about advisory or speaking engagements." },
    { id: "other", label: "Other", icon: AtSign, desc: "Press, hiring, general inquiries." },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 pt-32 sm:pt-40 pb-10">
        <div className="flex items-center gap-3 text-charcoal-light">
          <span className="h-px w-10 bg-charcoal-light/40" />
          <span className="text-xs font-semibold tracking-[0.2em]">WORK WITH UPCOUNT ONLINE</span>
        </div>
        <h1 className="mt-4 text-4xl sm:text-6xl font-black tracking-tight text-ink leading-[0.95]">
          Let&apos;s build<br />
          something together.
        </h1>
        <p className="mt-6 max-w-xl text-base text-charcoal-light leading-relaxed">
          We partner with founders, operators, and business teams on editorial features, case studies,
          and content partnerships. Tell us what you are working on.
        </p>
      </section>

      <section className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 pb-20 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-border bg-paper p-6">
            <p className="text-xs font-semibold tracking-[0.2em] text-charcoal-light">REACH US</p>
            <ul className="mt-4 space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <Mail className="h-4 w-4 mt-0.5 text-terracotta" />
                <div>
                  <div className="font-semibold text-ink">hello@upcountonline.com</div>
                  <div className="text-charcoal-light">Partnerships, pitches, press</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <AtSign className="h-4 w-4 mt-0.5 text-terracotta" />
                <div>
                  <div className="font-semibold text-ink">@upcountonline</div>
                  <div className="text-charcoal-light">DM us on social</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 mt-0.5 text-terracotta" />
                <div>
                  <div className="font-semibold text-ink">Remote-first</div>
                  <div className="text-charcoal-light">Serving teams globally</div>
                </div>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-border bg-ink text-cream p-6">
            <p className="text-xs font-semibold tracking-[0.2em] text-cream/60">WHAT TO INCLUDE</p>
            <ul className="mt-4 space-y-2 text-sm text-cream/90 list-disc list-inside">
              <li>Your company and role in one sentence</li>
              <li>The topic or partnership you have in mind</li>
              <li>Any timeline or budget if applicable</li>
              <li>Links to your company, product, or previous work</li>
            </ul>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="lg:col-span-7 rounded-2xl border border-border bg-paper p-6 sm:p-8 space-y-6">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-charcoal-light">I&apos;M REACHING OUT FOR</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {types.map((t) => {
                const Icon = t.icon;
                const active = type === t.id;
                return (
                  <button
                    type="button"
                    key={t.id}
                    onClick={() => setType(t.id)}
                    className={`text-left rounded-xl border p-3 transition ${active ? "border-terracotta bg-cream" : "border-border bg-cream/40 hover:bg-cream"}`}
                  >
                    <Icon className={`h-4 w-4 ${active ? "text-terracotta" : "text-charcoal-light"}`} />
                    <div className="mt-2 text-sm font-semibold text-ink">{t.label}</div>
                    <div className="text-xs text-charcoal-light">{t.desc}</div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Your name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} required />
            <Field label="Email" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} required />
            <Field label="Company" value={form.company} onChange={(v) => setForm({ ...form, company: v })} />
            <Field label="City" value={form.city} onChange={(v) => setForm({ ...form, city: v })} placeholder="e.g. Singapore" />
          </div>

          <div>
            <label className="text-xs font-semibold tracking-[0.2em] text-charcoal-light">MESSAGE</label>
            <textarea
              required
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              rows={5}
              placeholder="Tell us about your company and what you have in mind…"
              className="mt-2 w-full rounded-xl border border-border bg-cream px-4 py-3 text-sm text-ink placeholder:text-charcoal-light focus:border-terracotta focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-cream hover:bg-terracotta transition-colors"
          >
            Send message <Send className="h-4 w-4" />
          </button>
          {submitted && (
            <p className="text-sm text-terracotta">Opening your email app… if nothing happened, write us at hello@upcountonline.com.</p>
          )}
        </form>
      </section>

      <Footer />
    </div>
  );
}

function Field({
  label, value, onChange, type = "text", required, placeholder,
}: { label: string; value: string; onChange: (v: string) => void; type?: string; required?: boolean; placeholder?: string }) {
  return (
    <div>
      <label className="text-xs font-semibold tracking-[0.2em] text-charcoal-light">{label.toUpperCase()}</label>
      <input
        type={type}
        required={required}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full rounded-xl border border-border bg-cream px-4 py-3 text-sm text-ink placeholder:text-charcoal-light focus:border-terracotta focus:outline-none"
      />
    </div>
  );
}
