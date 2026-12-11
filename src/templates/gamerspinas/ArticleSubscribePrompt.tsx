import { useLocation } from "@tanstack/react-router";
import * as Dialog from "@radix-ui/react-dialog";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, X } from "lucide-react";
import { isArticlePath, scheduleArticlePrompt } from "@/core/article-prompt";
import { subscribeToNewsletter } from "@/lib/newsletter";
import "./styles.css";

export function ArticleSubscribePrompt() {
  const location = useLocation();
  if (!isArticlePath(location.pathname)) return null;
  return <VisitPrompt key={`${location.pathname}:${location.state.__TSR_key}`} pathname={location.pathname} />;
}

function VisitPrompt({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const active = useRef(false);
  useEffect(() => {
    active.current = true;
    const cancel = scheduleArticlePrompt(pathname, () => setOpen(true));
    return () => { active.current = false; cancel(); };
  }, [pathname]);
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setBusy(true); setStatus("");
    try {
      await subscribeToNewsletter(name, email);
      if (active.current) setStatus("Subscription complete. Welcome to GamersPinas.");
    } catch (error) {
      if (active.current) setStatus(error instanceof Error ? error.message : "Subscription failed. Please try again.");
    } finally { if (active.current) setBusy(false); }
  };
  return <Dialog.Root open={open} onOpenChange={setOpen}>
    <Dialog.Portal>
      <Dialog.Overlay className="gp-subscribe-overlay" />
      <Dialog.Content className="gp-subscribe-modal gp-subscribe-floating">
        <Dialog.Close className="gp-subscribe-close" aria-label="Close newsletter signup"><X size={21}/></Dialog.Close>
        <p className="gp-kicker">THE GAMERSPINAS NEWSLETTER</p>
        <Dialog.Title className="gp-display" asChild><h2>STAY IN THE LOOP.</h2></Dialog.Title>
        <Dialog.Description>Get the latest gaming news, Filipino gaming stories, and exclusive updates straight to your inbox.</Dialog.Description>
        <form onSubmit={submit}>
          <label htmlFor="gp-prompt-name">Name</label><input id="gp-prompt-name" name="name" type="text" required maxLength={100} autoComplete="name" value={name} onChange={event => setName(event.target.value)}/>
          <label htmlFor="gp-prompt-email">Email address</label><input id="gp-prompt-email" name="email" type="email" required autoComplete="email" value={email} onChange={event => setEmail(event.target.value)}/>
          <button className="gp-button" type="submit" disabled={busy}>{busy ? "Joining…" : "Get Exclusive News"}<ArrowRight size={17}/></button>
        </form>
        <p className="gp-subscribe-status" role="status" aria-live="polite">{status}</p>
        <small>Unsubscribe any time. We respect your inbox.</small>
      </Dialog.Content>
    </Dialog.Portal>
  </Dialog.Root>;
}