"use server";

import { redirect } from "next/navigation";
import { z } from "zod";

import { safeInternalPath } from "@/lib/auth/safe-redirect";
import { getSiteUrl } from "@/lib/site-url";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const googleSignInSchema = z.object({ next: z.string().optional() });

export async function signInWithGoogleAction(formData: FormData): Promise<void> {
  const nextValue = formData.get("next");
  const parsed = googleSignInSchema.safeParse({
    next: typeof nextValue === "string" ? nextValue : undefined,
  });
  const destination = safeInternalPath(parsed.success ? parsed.data.next : undefined);
  const callbackUrl = new URL("/auth/callback", getSiteUrl());
  callbackUrl.searchParams.set("next", destination);

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: callbackUrl.toString() },
  });

  if (error || !data.url) redirect("/login?oauth=error");
  redirect(data.url);
}
