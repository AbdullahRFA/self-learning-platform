"use server";

import { requireAuthenticatedUser } from "@/lib/supabase/dal";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { getChapter, getSubtopic } from "@/content/it-bank/syllabus-registry";
import { chapterCompletionSchema, chapterSlugSchema, subtopicVisitSchema } from "./schemas";

export async function getChapterProgress(input: unknown) {
  const chapterSlug = chapterSlugSchema.parse(input);
  if (!getChapter(chapterSlug)) throw new Error("Chapter is not part of the IT Bank syllabus.");
  await requireAuthenticatedUser();
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.from("chapter_progress").select("is_completed").eq("track_id", "it-bank").eq("chapter_slug", chapterSlug).maybeSingle();
  if (error) throw new Error("Chapter progress could not be loaded.");
  return { completed: data?.is_completed ?? false };
}

export async function getAllChapterProgress() {
  await requireAuthenticatedUser();
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.from("chapter_progress").select("chapter_slug, is_completed").eq("track_id", "it-bank");
  if (error) throw new Error("Chapter progress could not be loaded.");
  return (data ?? []).map((row) => ({ chapterSlug: row.chapter_slug, completed: row.is_completed }));
}

export async function setChapterCompletion(input: unknown) {
  const { id } = await requireAuthenticatedUser();
  const { chapterSlug, completed } = chapterCompletionSchema.parse(input);
  if (!getChapter(chapterSlug)) throw new Error("Chapter is not part of the IT Bank syllabus.");
  const supabase = await createSupabaseServerClient();
  const { data: existing, error: readError } = await supabase.from("chapter_progress").select("id").eq("user_id", id).eq("track_id", "it-bank").eq("chapter_slug", chapterSlug).maybeSingle();
  if (readError) throw new Error("Chapter completion could not be saved.");
  const completion = {
    is_completed: completed,
    completed_at: completed ? new Date().toISOString() : null,
  };
  const { error } = existing
    ? await supabase.from("chapter_progress").update(completion).eq("id", existing.id)
    : await supabase.from("chapter_progress").insert({
    user_id: id,
    track_id: "it-bank",
    chapter_slug: chapterSlug,
    ...completion,
  });
  if (error) throw new Error("Chapter completion could not be saved.");
  if (completed) {
    const { error: activityError } = await supabase.rpc("record_activity");
    if (activityError) throw new Error("Study activity could not be recorded.");
  }
  return { completed };
}

export async function recordSubtopicVisit(input: unknown) {
  const { id } = await requireAuthenticatedUser();
  const { chapterSlug, subtopicSlug } = subtopicVisitSchema.parse(input);
  if (!getSubtopic(chapterSlug, subtopicSlug)) throw new Error("Topic is not part of the IT Bank syllabus.");
  const supabase = await createSupabaseServerClient();
  const values = { last_visited_subtopic: subtopicSlug, last_visited_at: new Date().toISOString() };
  const { data, error } = await supabase.from("chapter_progress").update(values).eq("user_id", id).eq("track_id", "it-bank").eq("chapter_slug", chapterSlug).select("id").maybeSingle();
  if (error) throw new Error("Last visited topic could not be saved.");
  if (!data) {
    const { error: insertError } = await supabase.from("chapter_progress").insert({
      user_id: id,
      track_id: "it-bank",
      chapter_slug: chapterSlug,
      ...values,
    });
    if (insertError) throw new Error("Last visited topic could not be saved.");
  }
  return { saved: true };
}
