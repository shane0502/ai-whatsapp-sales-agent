"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createSupabaseAuthClient } from "@/lib/supabase/auth";

function getSiteUrl(origin: string | null) {
  return origin || process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
}

export async function signInWithEmail(formData: FormData) {
  const email = String(formData.get("email") || "").trim();

  if (!email) {
    redirect("/login?error=missing-email");
  }

  const headerStore = await headers();
  const supabase = await createSupabaseAuthClient();
  const siteUrl = getSiteUrl(headerStore.get("origin"));

  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: {
      emailRedirectTo: `${siteUrl}/auth/callback`
    }
  });

  if (error) {
    redirect("/login?error=email-login-failed");
  }

  redirect("/login?message=check-email");
}

export async function signInWithGoogle() {
  const headerStore = await headers();
  const supabase = await createSupabaseAuthClient();
  const siteUrl = getSiteUrl(headerStore.get("origin"));

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: `${siteUrl}/auth/callback`
    }
  });

  if (error || !data.url) {
    redirect("/login?error=google-login-failed");
  }

  redirect(data.url);
}

export async function signOut() {
  const supabase = await createSupabaseAuthClient();
  await supabase.auth.signOut();
  redirect("/login");
}
