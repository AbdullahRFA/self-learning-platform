"use server";

import { redirect } from "next/navigation";

import { requireAuthenticatedUser } from "@/lib/supabase/dal";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { getSiteUrl } from "@/lib/site-url";
import { emailSchema, passwordSchema, readString, type AuthFormState } from "./schemas";

export async function requestPasswordResetAction(_previous: AuthFormState, formData: FormData): Promise<AuthFormState> {
  const parsed = emailSchema.safeParse({ email: readString(formData, "email").trim().toLowerCase() });
  if (!parsed.success) return { message: "Enter a valid email address." };

  const supabase = await createSupabaseServerClient();
  await supabase.auth.resetPasswordForEmail(parsed.data.email, {
    redirectTo: `${getSiteUrl()}/auth/confirm?type=recovery`,
  });

  return { message: "If an account matches that address, password reset instructions will arrive shortly.", success: true };
}

export async function updatePasswordAction(_previous: AuthFormState, formData: FormData): Promise<AuthFormState> {
  await requireAuthenticatedUser();
  const parsed = passwordSchema.safeParse({
    password: readString(formData, "password"),
    confirmPassword: readString(formData, "confirmPassword"),
  });
  if (!parsed.success) return { message: parsed.error.issues[0]?.message ?? "Check your password and try again." };

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.updateUser({ password: parsed.data.password });
  if (error) return { message: "We couldn’t update your password. Please request a new reset email." };

  redirect("/dashboard");
}
