import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Brand } from "@/templates/gamerspinas/Shared";
import "@/templates/gamerspinas/admin.css";
import { useState } from "react";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { supabase } from "@/lib/supabase";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Admin Sign In — GamersPinas" },
      { name: "description", content: "Sign in to manage GamersPinas content." },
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
          setMessage("Account created. Check your email to confirm it, then sign in.");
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
    <div className="gp-page gp-admin gp-auth">
      <div className="gp-admin-card gp-auth-card">
        <Link to="/" aria-label="GamersPinas home"><Brand /></Link>
        <h1 className="gp-display">{isSignUp ? "CREATE ACCOUNT" : "ADMIN SIGN IN"}</h1>
        <p>{isSignUp ? "Create an account, then ask the site owner to grant it admin access." : "Sign in to publish and manage GamersPinas content."}</p>
        {error && <p className="gp-admin-alert" role="alert">{error}</p>}
        {message && <p className="gp-admin-ok" role="status">{message}</p>}
        <form onSubmit={handleSubmit}>
          <label className="gp-field"><span>Email</span>
            <input id="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="you@gamerspinas.com" />
          </label>
          <label className="gp-field"><span>Password</span>
            <div className="gp-pw">
              <input id="password" type={showPassword ? "text" : "password"} autoComplete={isSignUp ? "new-password" : "current-password"} value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} placeholder="At least 6 characters" />
              <button type="button" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword(!showPassword)}>{showPassword ? <EyeOff size={16} /> : <Eye size={16} />}</button>
            </div>
          </label>
          <button type="submit" disabled={loading} className="gp-button">{loading && <Loader2 size={16} className="gp-spin" />}{isSignUp ? "Create account" : "Sign in"}</button>
        </form>
        <button className="gp-auth-switch" onClick={() => { setIsSignUp(!isSignUp); setError(""); setMessage(""); }}>
          {isSignUp ? "Already have an account? Sign in" : "Need an account? Create one"}
        </button>
      </div>
    </div>
  );
}
