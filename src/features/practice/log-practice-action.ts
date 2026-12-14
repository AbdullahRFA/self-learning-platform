"use server";

import { requireAuthenticatedUser } from "@/lib/supabase/dal";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { getChapter, getSubtopic } from "@/content/it-bank/syllabus-registry";
import { practiceCompletionSchema } from "./schemas";

export async function logPracticeCompletion(input: unknown) {
  const { id } = await requireAuthenticatedUser();
  const data = practiceCompletionSchema.parse(input);
  const chapter = getChapter(data.chapterSlug);
  if (!chapter || !getSubtopic(data.chapterSlug, data.subtopicSlug)) {
    throw new Error("Practice topic is not part of the IT Bank syllabus.");
  }
  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.from("practice_logs").insert({
    user_id: id,
    track_id: "it-bank",
    chapter_slug: data.chapterSlug,
    subtopic_slug: data.subtopicSlug,
    questions_attempted: data.questionsAttempted,
    questions_correct: data.questionsCorrect,
    duration_seconds: data.durationSeconds,
  });
  if (error) throw new Error("Practice session could not be saved.");
  const { error: activityError } = await supabase.rpc("record_activity");
  if (activityError) throw new Error("Study activity could not be recorded.");
  return { saved: true };
}
