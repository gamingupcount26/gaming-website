import { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY } from "./supabase";

export function normalizeNewsletterEmail(email: string): string {
  const normalized = email.trim().toLowerCase();
  if (normalized.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized)) {
    throw new Error("Please enter a valid email address.");
  }
  return normalized;
}

export async function subscribeToNewsletter(name: string, email: string) {
  const normalizedName = name.trim().replace(/\s+/g, " ");
  if (!normalizedName || normalizedName.length > 100) {
    throw new Error("Please enter your name (up to 100 characters).");
  }
  const response = await fetch(`${SUPABASE_URL}/rest/v1/rpc/subscribe_gamerspinas`, {
    method: "POST",
    headers: { apikey: SUPABASE_PUBLISHABLE_KEY, "Content-Type": "application/json" },
    body: JSON.stringify({ subscriber_name: normalizedName, subscriber_email: normalizeNewsletterEmail(email) }),
  });
  if (!response.ok) {
    throw new Error("Newsletter subscription failed. Please try again.");
  }
}