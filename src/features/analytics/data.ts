import { syllabusRegistry } from "@/content/it-bank/syllabus-registry";
import { aggregateAnalytics, type AnalyticsAttempt, type PracticeSummary } from "./aggregation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { requireAuthenticatedUser } from "@/lib/supabase/dal";

const PAGE_SIZE = 500;

async function fetchAll<T>(
  fetchPage: (from: number, to: number) => Promise<{ data: T[] | null; error: { message: string } | null }>,
) {
  const rows: T[] = [];
  for (let from = 0; ; from += PAGE_SIZE) {
    const { data, error } = await fetchPage(from, from + PAGE_SIZE - 1);
    if (error) throw new Error("Analytics data could not be loaded.");
    const page = data ?? [];
    rows.push(...page);
    if (page.length < PAGE_SIZE) return rows;
  }
}

export type ActivityItem = {
  id: string;
  kind: "practice" | "completion" | "mcq" | "written";
  chapterTitle: string;
  detail: string;
  at: string;
};

export async function getAnalyticsData() {
  const { id } = await requireAuthenticatedUser();
  const supabase = await createSupabaseServerClient();
  const [practiceRows, completionRows, mcqRows, writtenRows] = await Promise.all([
    fetchAll(async (from, to) => await supabase.from("practice_logs")
      .select("id, chapter_slug, questions_attempted, questions_correct, duration_seconds, practiced_at")
      .eq("user_id", id).eq("track_id", "it-bank").order("practiced_at", { ascending: true }).range(from, to)),
    fetchAll(async (from, to) => await supabase.from("chapter_progress")
      .select("id, chapter_slug, completed_at").eq("user_id", id).eq("track_id", "it-bank")
      .eq("is_completed", true).not("completed_at", "is", null)
      .order("completed_at", { ascending: true }).range(from, to)),
    fetchAll(async (from, to) => await supabase.from("mcq_attempts")
      .select("id, chapter_slug, mode, correct_count, wrong_count, skipped_count, score, max_score, time_taken_seconds, total_questions, attempt_number, created_at")
      .eq("user_id", id).eq("track_id", "it-bank").order("created_at", { ascending: true }).range(from, to)),
    fetchAll(async (from, to) => await supabase.from("written_attempts")
      .select("id, chapter_slug, self_assessed_score, max_score, attempt_number, created_at")
      .eq("user_id", id).eq("track_id", "it-bank").order("created_at", { ascending: true }).range(from, to)),
  ]);

  const chapters = syllabusRegistry.map(({ slug, title }) => ({ slug, title }));
  const attempts: AnalyticsAttempt[] = mcqRows.map((row) => ({
    chapterSlug: row.chapter_slug,
    correctCount: row.correct_count,
    wrongCount: row.wrong_count,
    skippedCount: row.skipped_count,
    score: Number(row.score),
    maxScore: Number(row.max_score),
    timeTakenSeconds: row.time_taken_seconds,
    totalQuestions: row.total_questions,
    createdAt: row.created_at,
    mode: row.mode,
  }));
  const practices: PracticeSummary[] = practiceRows.map((row) => ({
    questionsAttempted: row.questions_attempted,
    questionsCorrect: row.questions_correct,
    durationSeconds: row.duration_seconds,
  }));
  const titles = new Map<string, string>(chapters.map((chapter) => [chapter.slug, chapter.title]));
  const activity: ActivityItem[] = [
    ...practiceRows.flatMap((row) => {
      const chapterTitle = titles.get(row.chapter_slug);
      return chapterTitle ? [{
        id: `practice-${row.id}`,
        kind: "practice" as const,
        chapterTitle,
        detail: `${row.questions_correct} of ${row.questions_attempted} practice questions correct`,
        at: row.practiced_at,
      }] : [];
    }),
    ...completionRows.flatMap((row) => {
      const chapterTitle = titles.get(row.chapter_slug);
      return chapterTitle && row.completed_at ? [{
        id: `completion-${row.id}`,
        kind: "completion" as const,
        chapterTitle,
        detail: "Chapter completed",
        at: row.completed_at,
      }] : [];
    }),
    ...mcqRows.flatMap((row) => {
      const chapterTitle = titles.get(row.chapter_slug);
      return chapterTitle ? [{
        id: `mcq-${row.id}`,
        kind: "mcq" as const,
        chapterTitle,
        detail: `${row.mode === "exam" ? "Exam" : "Mistake review"} attempt ${row.attempt_number}: ${row.score} / ${row.max_score}`,
        at: row.created_at,
      }] : [];
    }),
    ...writtenRows.flatMap((row) => {
      const chapterTitle = titles.get(row.chapter_slug);
      const result = row.self_assessed_score === null ? "awaiting self-grade" : `${row.self_assessed_score} / ${row.max_score}`;
      return chapterTitle ? [{
        id: `written-${row.id}`,
        kind: "written" as const,
        chapterTitle,
        detail: `Written attempt ${row.attempt_number}: ${result}`,
        at: row.created_at,
      }] : [];
    }),
  ].sort((left, right) => Date.parse(right.at) - Date.parse(left.at));

  return { summary: aggregateAnalytics(chapters, attempts, practices), activity };
}
