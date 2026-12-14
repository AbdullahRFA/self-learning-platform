"use server";

import { redirect } from "next/navigation";

import { safeInternalPath } from "@/lib/auth/safe-redirect";
import { requireAuthenticatedUser } from "@/lib/supabase/dal";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { loginSchema, readString, type AuthFormState } from "./schemas";

export async function loginAction(_previous: AuthFormState, formData: FormData): Promise<AuthFormState> {
  const parsed = loginSchema.safeParse({
    email: readString(formData, "email").trim().toLowerCase(),
    password: readString(formData, "password"),
    next: readString(formData, "next"),
  });
  if (!parsed.success) return { message: parsed.error.issues[0]?.message ?? "Check the information and try again." };

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.signInWithPassword({ email: parsed.data.email, password: parsed.data.password });
  if (error) return { message: "We couldn’t sign you in with those details. Check them and try again." };

  redirect(safeInternalPath(parsed.data.next));
}

export async function signOutAction(): Promise<void> {
  await requireAuthenticatedUser();
  const supabase = await createSupabaseServerClient();
  await supabase.auth.signOut();
  redirect("/login");
}
