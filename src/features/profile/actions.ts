"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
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

import {
  avatarPathSchema,
  avatarUploadSchema,
  isOwnedAvatarPath,
  matchesAvatarSignature,
} from "./validation";

export async function createAvatarUpload(input: unknown) {
  const parsed = avatarUploadSchema.safeParse(input);
  if (!parsed.success) return { error: "Choose a JPG, PNG, or WebP image no larger than 2 MB." } as const;
  const user = await requireAuthenticatedUser();
  const extension = ({ "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" } as const)[parsed.data.contentType];
  const path = `${user.id}/${crypto.randomUUID()}.${extension}`;
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.storage.from("avatars").createSignedUploadUrl(path, { upsert: false });
  if (error || !data) return { error: "A secure avatar upload link could not be created." } as const;
  return { path, token: data.token } as const;
}

export async function finishAvatarUpload(input: unknown) {
  const parsed = z.object({ path: avatarPathSchema, contentType: z.enum(["image/jpeg", "image/png", "image/webp"]) }).safeParse(input);
  if (!parsed.success) return { error: "Avatar upload details are invalid." } as const;
  const user = await requireAuthenticatedUser();
  if (!isOwnedAvatarPath(parsed.data.path, user.id)) return { error: "Avatar path is invalid." } as const;
  const supabase = await createSupabaseServerClient();
  const { data: object, error: listError } = await supabase.storage.from("avatars").list(user.id, { search: parsed.data.path.slice(user.id.length + 1) });
  const fileName = parsed.data.path.slice(user.id.length + 1);
  const stored = object?.find((item) => item.name === fileName);
  if (listError || !stored || (stored.metadata?.size ?? 0) > 2 * 1024 * 1024 || stored.metadata?.mimetype !== parsed.data.contentType)
    return { error: "The uploaded image could not be verified." } as const;
  const { data: file, error: downloadError } = await supabase.storage.from("avatars").download(parsed.data.path);
  if (downloadError || !file || !matchesAvatarSignature(new Uint8Array(await file.arrayBuffer()), parsed.data.contentType))
    return { error: "The uploaded file is not a valid image of the selected type." } as const;
  const { data: profile, error: profileError } = await supabase.from("profiles").select("avatar_url").eq("id", user.id).maybeSingle();
  if (profileError || !profile) return { error: "Your profile could not be updated." } as const;
  const { error: updateError } = await supabase.from("profiles").update({ avatar_url: parsed.data.path }).eq("id", user.id);
  if (updateError) return { error: "Your avatar could not be saved." } as const;
  if (profile.avatar_url && isOwnedAvatarPath(profile.avatar_url, user.id) && profile.avatar_url !== parsed.data.path) {
    await supabase.storage.from("avatars").remove([profile.avatar_url]);
  }
  revalidatePath("/profile");
  revalidatePath("/dashboard");
  return { success: true } as const;
}

export async function getAvatarNavigationData() {
  const user = await requireAuthenticatedUser();
  const supabase = await createSupabaseServerClient();
  const { data: profile, error } = await supabase.from("profiles").select("full_name, avatar_url").eq("id", user.id).maybeSingle();
  if (error || !profile) return { name: "Profile", url: null };
  if (!profile.avatar_url || !isOwnedAvatarPath(profile.avatar_url, user.id)) return { name: profile.full_name ?? "Profile", url: null };
  const { data } = await supabase.storage.from("avatars").createSignedUrl(profile.avatar_url, 3600);
  return { name: profile.full_name ?? "Profile", url: data?.signedUrl ?? null };
}
