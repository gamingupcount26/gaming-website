import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  getCookiePreferences,
  onOpenCookieSettings,
  saveCookiePreferences,
} from "@/lib/cookie-consent";

function Toggle({
  checked,
  disabled,
  onChange,
}: {
  checked: boolean;
  disabled?: boolean;
  onChange?: (value: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => onChange?.(!checked)}
      className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
        checked ? "bg-brand-blue" : "bg-foreground/20"
      } ${disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer"}`}
    >
      <span
        className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-background shadow transition-transform ${
          checked ? "translate-x-5" : "translate-x-0"
        }`}
      />
    </button>
  );
}

export function CookieConsent() {
  const [mounted, setMounted] = useState(false);
  const [bannerVisible, setBannerVisible] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    setMounted(true);
    const existing = getCookiePreferences();
    if (existing) {
      setAnalytics(existing.analytics);
      setMarketing(existing.marketing);
    } else {
      setBannerVisible(true);
    }
    return onOpenCookieSettings(() => {
      const current = getCookiePreferences();
      setAnalytics(current?.analytics ?? false);
      setMarketing(current?.marketing ?? false);
      setSettingsOpen(true);
    });
  }, []);

  if (!mounted) return null;

  const save = (next: { analytics: boolean; marketing: boolean }) => {
    saveCookiePreferences(next);
    setAnalytics(next.analytics);
    setMarketing(next.marketing);
    setBannerVisible(false);
    setSettingsOpen(false);
  };

  return (
    <>
      {bannerVisible && (
        <div className="fixed inset-x-0 bottom-0 z-[60] border-t border-border bg-background shadow-[0_-8px_30px_rgba(0,0,0,0.08)]">
          <div className="mx-auto flex max-w-[1280px] flex-col gap-4 px-5 py-5 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-10">
            <p className="max-w-2xl text-sm leading-relaxed text-foreground/80">
              We use cookies to run the site and, with your permission, to understand how it&apos;s
              used and to improve our content. Read our{" "}
              <Link to="/privacy" className="underline underline-offset-2 hover:text-foreground">
                Privacy Policy
              </Link>
              .
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <Button
                variant="outline"
                className="rounded-full px-5 text-[12px] uppercase tracking-[0.1em]"
                onClick={() => setSettingsOpen(true)}
              >
                Customize
              </Button>
              <Button
                variant="outline"
                className="rounded-full px-5 text-[12px] uppercase tracking-[0.1em]"
                onClick={() => save({ analytics: false, marketing: false })}
              >
                Reject all
              </Button>
              <Button
                className="rounded-full bg-ink px-5 text-[12px] uppercase tracking-[0.1em] text-background transition-opacity hover:opacity-85"
                onClick={() => save({ analytics: true, marketing: true })}
              >
                Accept all
              </Button>
            </div>
          </div>
        </div>
      )}

      <Dialog open={settingsOpen} onOpenChange={setSettingsOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Cookie Settings</DialogTitle>
            <DialogDescription>
              Choose which cookies we can use. Strictly necessary cookies are always on because the
              site can&apos;t function without them.
            </DialogDescription>
          </DialogHeader>

          <div className="mt-2 space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-foreground">Strictly necessary</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  Required for security, authentication and remembering your cookie choices.
                </p>
              </div>
              <Toggle checked disabled />
            </div>

            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-foreground">Analytics</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  Helps us understand which articles are read so we can improve our content.
                </p>
              </div>
              <Toggle checked={analytics} onChange={setAnalytics} />
            </div>

            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-foreground">Marketing</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  Used to measure campaigns and show more relevant offers on other platforms.
                </p>
              </div>
              <Toggle checked={marketing} onChange={setMarketing} />
            </div>
          </div>

          <div className="mt-6 flex flex-wrap justify-end gap-2">
            <Button
              variant="outline"
              className="rounded-full px-5 text-[12px] uppercase tracking-[0.1em]"
              onClick={() => save({ analytics: false, marketing: false })}
            >
              Reject all
            </Button>
            <Button
              className="rounded-full bg-ink px-5 text-[12px] uppercase tracking-[0.1em] text-background transition-opacity hover:opacity-85"
              onClick={() => save({ analytics, marketing })}
            >
              Save preferences
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
