import { chapterLoaders } from "@/content/it-bank/chapter-loaders";
import { syllabusRegistry } from "@/content/it-bank/syllabus-registry";
import { requireAuthenticatedUser } from "@/lib/supabase/dal";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { deriveOpenMistakes, type MistakeAnswer, type MistakeAttempt } from "./derive";

const PAGE_SIZE = 500;

type Snapshot = { id: string; selectedIndex: number | null; correctIndex: number };

function parseSnapshot(value: unknown): Snapshot[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((entry): Snapshot[] => {
    if (typeof entry !== "object" || entry === null || !("id" in entry) || typeof entry.id !== "string" ||
      !("selectedIndex" in entry) || !(entry.selectedIndex === null || typeof entry.selectedIndex === "number") ||
      !("correctIndex" in entry) || typeof entry.correctIndex !== "number") return [];
    return [{ id: entry.id, selectedIndex: entry.selectedIndex, correctIndex: entry.correctIndex }];
  });
}

export async function getMistakeNotebook() {
  const { id: userId } = await requireAuthenticatedUser();
  const supabase = await createSupabaseServerClient();
  const attempts: { chapter_slug: string; created_at: string; answers_snapshot: unknown }[] = [];
  for (let from = 0; ; from += PAGE_SIZE) {
    const { data, error } = await supabase.from("mcq_attempts")
      .select("chapter_slug, created_at, answers_snapshot")
      .eq("user_id", userId).eq("track_id", "it-bank").order("created_at", { ascending: true }).range(from, from + PAGE_SIZE - 1);
    if (error) throw new Error("Mistake notebook could not be loaded.");
    attempts.push(...(data ?? []));
    if (!data || data.length < PAGE_SIZE) break;
  }

  const attemptGroups = new Map<string, MistakeAttempt[]>();
  for (const attempt of attempts) {
    const group = attemptGroups.get(attempt.chapter_slug) ?? [];
    group.push({ createdAt: attempt.created_at, answers: parseSnapshot(attempt.answers_snapshot) satisfies readonly MistakeAnswer[] });
    attemptGroups.set(attempt.chapter_slug, group);
  }

  const groups = await Promise.all(syllabusRegistry.map(async (chapter) => {
    const openIds = deriveOpenMistakes(attemptGroups.get(chapter.slug) ?? []);
    if (!openIds.size) return null;
    const content = await chapterLoaders[chapter.slug]?.();
    const bank = content?.mcqs ?? [];
    const questions = bank.filter((question) => openIds.has(question.id)).map(({ id, subtopicSlug, question, options }) => ({ id, subtopicSlug, question, options }));
    return questions.length ? { chapterSlug: chapter.slug, chapterTitle: chapter.title, questions } : null;
  }));
  return groups.filter((group): group is NonNullable<typeof group> => group !== null);
}
