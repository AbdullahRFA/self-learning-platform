"use server";

import { createSupabaseServerClient } from "@/lib/supabase/server";
import { getSiteUrl } from "@/lib/site-url";
import { readString, registerSchema, type AuthFormState } from "./schemas";

export async function registerAction(_previous: AuthFormState, formData: FormData): Promise<AuthFormState> {
  const parsed = registerSchema.safeParse({
    fullName: readString(formData, "fullName"),
    email: readString(formData, "email").trim().toLowerCase(),
    password: readString(formData, "password"),
  });
  if (!parsed.success) return { message: parsed.error.issues[0]?.message ?? "Check the information and try again." };

  const supabase = await createSupabaseServerClient();
  await supabase.auth.signUp({
    email: parsed.data.email,
    password: parsed.data.password,
    options: {
      data: { full_name: parsed.data.fullName },
      emailRedirectTo: `${getSiteUrl()}/auth/confirm?type=email`,
    },
  });

  return { message: "If this address can be registered, you’ll receive a confirmation email shortly.", success: true };
}
