import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { supabase } from "@/lib/supabase";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Sign In - Upcount Online Admin" },
      { name: "description", content: "Sign in to your Upcount Online admin account." },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      if (isSignUp) {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: window.location.origin },
        });
        if (error) throw error;
        if (data.session) {
          navigate({ to: "/admin/dashboard" });
        } else {
          setMessage("Account created. You can sign in now.");
          setIsSignUp(false);
        }
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;

        // Guard against a wrong device clock: the session can be issued fine but
        // be rejected as "not yet valid" / "expired" on the very next request,
        // which silently bounces the user back to this page.
        const issuedAt = data.session?.expires_at
          ? data.session.expires_at * 1000 - (data.session.expires_in ?? 3600) * 1000
          : null;
        const skewMs = issuedAt ? Math.abs(Date.now() - issuedAt) : 0;

        const { data: verified, error: verifyError } = await supabase.auth.getUser();
        if (verifyError || !verified.user) {
          await supabase.auth.signOut();
          if (skewMs > 60_000) {
            const minutes = Math.round(skewMs / 60_000);
            throw new Error(
              `Your device clock is off by about ${minutes} minute${minutes === 1 ? "" : "s"}, so the sign-in couldn't be confirmed. Set your date and time to update automatically, then try again.`,
            );
          }
          throw new Error(
            "Sign-in couldn't be confirmed. Please check your device date and time settings, then try again.",
          );
        }

        if (skewMs > 60_000) {
          const minutes = Math.round(skewMs / 60_000);
          setMessage(
            `Heads up: your device clock is off by about ${minutes} minute${minutes === 1 ? "" : "s"}. You may get signed out unexpectedly until you fix it.`,
          );
        }

        navigate({ to: "/admin/dashboard" });
      }
    } catch (err: any) {
      setError(err.message || "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-cream px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">Upcount Online</h1>
          <p className="mt-2 text-muted-foreground">
            {isSignUp ? "Create your admin account" : "Sign in to your admin account"}
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
          {error && (
            <div className="mb-4 rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive">
              {error}
            </div>
          )}
          {message && (
            <div className="mb-4 rounded-lg bg-primary/10 px-4 py-3 text-sm text-primary">
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-card-foreground mb-1.5"
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                placeholder="admin@upcountonline.com"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-card-foreground mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 pr-12 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-primary px-4 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading && <Loader2 className="h-4 w-4 animate-spin" />}
              {isSignUp ? "Create Account" : "Sign In"}
            </button>
          </form>

          <div className="mt-6 text-center">
            <button
              onClick={() => {
                setIsSignUp(!isSignUp);
                setError("");
                setMessage("");
              }}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {isSignUp ? "Already have an account? Sign in" : "Need an account? Sign up"}
            </button>
          </div>
        </div>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          <a href="/" className="hover:text-foreground transition-colors">
            &larr; Back to Upcount Online
          </a>
        </p>
      </div>
    </div>
  );
}
