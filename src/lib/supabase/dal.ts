import { createSupabaseServerClient } from "./server";
import { syllabusRegistry } from "@/content/it-bank/syllabus-registry";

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

function dhakaDate(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Dhaka",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const value = (type: string) => parts.find((part) => part.type === type)?.value;
  return `${value("year")}-${value("month")}-${value("day")}`;
}

function isTodayOrYesterday(date: string | null, today: string) {
  if (!date) return false;
  const daysAgo = (Date.parse(`${today}T00:00:00Z`) - Date.parse(`${date}T00:00:00Z`)) / 86_400_000;
  return daysAgo === 0 || daysAgo === 1;
}

export async function getDashboardSummary() {
  const { id } = await requireAuthenticatedUser();
  const supabase = await createSupabaseServerClient();
  const [profileResult, progressResult, practiceResult] = await Promise.all([
    supabase.from("profiles").select("full_name, study_streak, last_active_date").eq("id", id).maybeSingle(),
    supabase.from("chapter_progress").select("chapter_slug, is_completed, last_visited_subtopic, last_visited_at").eq("user_id", id).eq("track_id", "it-bank"),
    supabase.from("practice_logs").select("id, chapter_slug, questions_attempted, practiced_at").eq("user_id", id).eq("track_id", "it-bank").order("practiced_at", { ascending: false }).limit(5),
  ]);

  if (profileResult.error || progressResult.error || practiceResult.error) {
    throw new Error("Dashboard data could not be loaded.");
  }

  const profile = profileResult.data;
  const progress = progressResult.data ?? [];
  const chapters = new Map<string, (typeof syllabusRegistry)[number]>(syllabusRegistry.map((chapter) => [chapter.slug, chapter]));
  const mostRecent = [...progress]
    .filter((row) => row.last_visited_at && row.last_visited_subtopic)
    .sort((left, right) => Date.parse(right.last_visited_at ?? "") - Date.parse(left.last_visited_at ?? ""))[0];
  const resumeChapter = mostRecent ? chapters.get(mostRecent.chapter_slug) : undefined;
  const resumeSubtopic = resumeChapter?.subtopics.find((topic) => topic.slug === mostRecent?.last_visited_subtopic);
  const today = dhakaDate();

  return {
    name: profile?.full_name,
    completedChapters: progress.filter((row) => row.is_completed && chapters.has(row.chapter_slug)).length,
    streak: profile && isTodayOrYesterday(profile.last_active_date, today) ? profile.study_streak : 0,
    resume: resumeChapter && resumeSubtopic
      ? {
          chapterTitle: resumeChapter.title,
          subtopicTitle: resumeSubtopic.title,
          href: `/it-bank/${resumeChapter.slug}/${resumeSubtopic.slug}`,
        }
      : null,
    activity: (practiceResult.data ?? []).flatMap((row) => {
      const chapter = chapters.get(row.chapter_slug);
      if (!chapter) return [];
      return [{
        id: row.id,
        chapterTitle: chapter.title,
        questionsAttempted: row.questions_attempted,
        at: row.practiced_at,
        displayDate: new Intl.DateTimeFormat("en", { dateStyle: "medium", timeZone: "Asia/Dhaka" }).format(new Date(row.practiced_at)),
      }];
    }),
  };
}
