"use server";

import { revalidatePath } from "next/cache";
import { requireAuthenticatedUser } from "@/lib/supabase/dal";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { profileSchema } from "./validation";

export async function updateProfile(input: unknown) {
  const parsed = profileSchema.safeParse(input);
  if (!parsed.success) return { error: "Check your name and target exam." } as const;

  const user = await requireAuthenticatedUser();
  const supabase = await createSupabaseServerClient();
  const { error } = await supabase
    .from("profiles")
    .update({ full_name: parsed.data.fullName, target_exam: parsed.data.targetExam })
    .eq("id", user.id);
  if (error) return { error: "Your profile could not be saved. Please retry." } as const;
  revalidatePath("/profile");
  return { success: true } as const;
}
