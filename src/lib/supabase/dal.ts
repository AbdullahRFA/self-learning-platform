import { createSupabaseServerClient } from "./server";
import { syllabusRegistry } from "@/content/it-bank/syllabus-registry";
import { dhakaDate } from "@/features/progress/streak";

export class UnauthenticatedError extends Error {
  constructor() {
    super("Authentication is required for this operation.");
    this.name = "UnauthenticatedError";
  }
}

/** Validates the signed JWT and returns its user identity for server-only callers. */
export async function requireAuthenticatedUser() {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.getClaims();
  const claims = data?.claims;
  const subject = claims?.sub;

  if (error || typeof subject !== "string") {
    throw new UnauthenticatedError();
  }

  return { id: subject, claims };
}

function isTodayOrYesterday(date: string | null, today: string) {
  if (!date) return false;
  const daysAgo =
    (Date.parse(`${today}T00:00:00Z`) - Date.parse(`${date}T00:00:00Z`)) /
    86_400_000;
  return daysAgo === 0 || daysAgo === 1;
}

export async function getDashboardSummary() {
  const { id } = await requireAuthenticatedUser();
  const supabase = await createSupabaseServerClient();
  const [
    profileResult,
    progressResult,
    practiceResult,
    completionResult,
    attemptsResult,
    writtenAttemptsResult,
  ] = await Promise.all([
    supabase
      .from("profiles")
      .select("full_name, study_streak, last_active_date")
      .eq("id", id)
      .maybeSingle(),
    supabase
      .from("chapter_progress")
      .select(
        "chapter_slug, is_completed, completed_at, last_visited_subtopic, last_visited_at",
      )
      .eq("user_id", id)
      .eq("track_id", "it-bank"),
    supabase
      .from("practice_logs")
      .select("id, chapter_slug, questions_attempted, practiced_at")
      .eq("user_id", id)
      .eq("track_id", "it-bank")
      .order("practiced_at", { ascending: false })
      .limit(5),
    supabase
      .from("chapter_progress")
      .select("id, chapter_slug, completed_at")
      .eq("user_id", id)
      .eq("track_id", "it-bank")
      .eq("is_completed", true)
      .not("completed_at", "is", null)
      .order("completed_at", { ascending: false })
      .limit(5),
    supabase
      .from("mcq_attempts")
      .select("id, chapter_slug, score, max_score, attempt_number, created_at")
      .eq("user_id", id)
      .eq("track_id", "it-bank")
      .eq("mode", "exam")
      .order("created_at", { ascending: false })
      .limit(5),
    supabase
      .from("written_attempts")
      .select(
        "id, chapter_slug, self_assessed_score, max_score, attempt_number, created_at",
      )
      .eq("user_id", id)
      .eq("track_id", "it-bank")
      .order("created_at", { ascending: false })
      .limit(5),
  ]);

  if (
    profileResult.error ||
    progressResult.error ||
    practiceResult.error ||
    completionResult.error ||
    attemptsResult.error ||
    writtenAttemptsResult.error
  ) {
    throw new Error("Dashboard data could not be loaded.");
  }

  const profile = profileResult.data;
  const progress = progressResult.data ?? [];
  const chapters = new Map<string, (typeof syllabusRegistry)[number]>(
    syllabusRegistry.map((chapter) => [chapter.slug, chapter]),
  );
  const mostRecent = [...progress]
    .filter((row) => row.last_visited_at && row.last_visited_subtopic)
    .sort(
      (left, right) =>
        Date.parse(right.last_visited_at ?? "") -
        Date.parse(left.last_visited_at ?? ""),
    )[0];
  const resumeChapter = mostRecent
    ? chapters.get(mostRecent.chapter_slug)
    : undefined;
  const resumeSubtopic = resumeChapter?.subtopics.find(
    (topic) => topic.slug === mostRecent?.last_visited_subtopic,
  );
  const today = dhakaDate(new Date());

  const activity = [
    ...(practiceResult.data ?? []).flatMap((row) => {
      const chapter = chapters.get(row.chapter_slug);
      if (!chapter) return [];
      return [
        {
          id: `practice-${row.id}`,
          kind: "practice" as const,
          chapterTitle: chapter.title,
          detail: `${row.questions_attempted} questions practiced`,
          at: row.practiced_at,
        },
      ];
    }),
    ...(completionResult.data ?? []).flatMap((row) => {
      const chapter = chapters.get(row.chapter_slug);
      if (!chapter || !row.completed_at) return [];
      return [
        {
          id: `completion-${row.id}`,
          kind: "completion" as const,
          chapterTitle: chapter.title,
          detail: "Chapter completed",
          at: row.completed_at,
        },
      ];
    }),
    ...(attemptsResult.data ?? []).flatMap((row) => {
      const chapter = chapters.get(row.chapter_slug);
      if (!chapter) return [];
      return [
        {
          id: `attempt-${row.id}`,
          kind: "attempt" as const,
          chapterTitle: chapter.title,
          detail: `MCQ attempt ${row.attempt_number}: ${row.score} / ${row.max_score}`,
          at: row.created_at,
        },
      ];
    }),
    ...(writtenAttemptsResult.data ?? []).flatMap((row) => {
      const chapter = chapters.get(row.chapter_slug);
      if (!chapter) return [];
      const result =
        row.self_assessed_score === null
          ? "awaiting self-grade"
          : `${row.self_assessed_score} / ${row.max_score}`;
      return [
        {
          id: `written-${row.id}`,
          kind: "written" as const,
          chapterTitle: chapter.title,
          detail: `Written attempt ${row.attempt_number}: ${result}`,
          at: row.created_at,
        },
      ];
    }),
  ]
    .sort((left, right) => Date.parse(right.at) - Date.parse(left.at))
    .slice(0, 5)
    .map((row) => ({
      ...row,
      displayDate: new Intl.DateTimeFormat("en", {
        dateStyle: "medium",
        timeZone: "Asia/Dhaka",
      }).format(new Date(row.at)),
    }));

  return {
    name: profile?.full_name,
    completedChapters: progress.filter(
      (row) => row.is_completed && chapters.has(row.chapter_slug),
    ).length,
    streak:
      profile && isTodayOrYesterday(profile.last_active_date, today)
        ? profile.study_streak
        : 0,
    resume:
      resumeChapter && resumeSubtopic
        ? {
            chapterTitle: resumeChapter.title,
            subtopicTitle: resumeSubtopic.title,
            href: `/it-bank/${resumeChapter.slug}/${resumeSubtopic.slug}`,
          }
        : null,
    activity,
  };
}
