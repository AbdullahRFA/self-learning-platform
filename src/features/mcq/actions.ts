"use server";

import { z } from "zod";

import { chapterLoaders } from "@/content/it-bank/chapter-loaders";
import { getChapter } from "@/content/it-bank/syllabus-registry";
import { requireAuthenticatedUser } from "@/lib/supabase/dal";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { scoreMcqAttempt } from "./scoring";
import { deriveOpenMistakes, type MistakeAttempt } from "@/features/mistakes/derive";

const submitSchema = z.object({
  chapterSlug: z.string().min(1).max(80),
  submissionId: z.string().uuid(),
  questionIds: z.array(z.string().min(1).max(100)).min(1).max(100),
  answers: z.record(z.string(), z.number().int().min(0).max(20).nullable()),
  shownOptions: z.record(z.string(), z.array(z.string().max(500)).min(2).max(20)),
  negativeMark: z.union([z.literal(0), z.literal(0.25)]),
  mode: z.enum(["exam", "mistake_review"]).default("exam"),
  timeLimitSeconds: z.number().int().min(60).max(14400).nullable(),
  timeTakenSeconds: z.number().int().min(0).max(14400),
});

export async function submitMcqAttempt(input: unknown) {
  const parsed = submitSchema.safeParse(input);
  if (!parsed.success) return { error: "Exam submission is invalid." } as const;

  const { id: userId } = await requireAuthenticatedUser();
  const supabase = await createSupabaseServerClient();
  if (parsed.data.mode === "mistake_review" && parsed.data.negativeMark !== 0) return { error: "Mistake review does not use negative marking." } as const;
  const { data: existing, error: lookupError } = await supabase.from("mcq_attempts")
    .select("id, attempt_number, score, correct_count, wrong_count, skipped_count, answers_snapshot")
    .eq("user_id", userId).eq("track_id", "it-bank").eq("chapter_slug", parsed.data.chapterSlug).eq("mode", parsed.data.mode)
    .contains("answers_snapshot", [{ submissionId: parsed.data.submissionId }]).maybeSingle();
  if (lookupError) return { error: "Your previous submission could not be checked." } as const;
  if (existing) {
    const previousReview = Array.isArray(existing.answers_snapshot) ? existing.answers_snapshot : [];
    return { attemptId: existing.id, attemptNumber: existing.attempt_number, review: previousReview, score: existing.score, correct: existing.correct_count, wrong: existing.wrong_count, skipped: existing.skipped_count } as const;
  }
  const chapter = getChapter(parsed.data.chapterSlug);
  const content = chapter && await chapterLoaders[chapter.slug]?.();
  if (!chapter || !content?.mcqs?.length) return { error: "This chapter has no MCQ exam yet." } as const;

  const bank = new Map(content.mcqs.map((item) => [item.id, item]));
  if (new Set(parsed.data.questionIds).size !== parsed.data.questionIds.length) return { error: "Exam contains repeated questions." } as const;
  const selected = parsed.data.questionIds.map((id) => bank.get(id));
  if (selected.some((item) => !item)) return { error: "Exam questions could not be verified." } as const;
  const verified = selected.filter((item): item is NonNullable<typeof item> => item !== undefined);

  if (parsed.data.mode === "mistake_review") {
    const { data: previousAttempts, error: attemptsError } = await supabase.from("mcq_attempts")
      .select("created_at, answers_snapshot")
      .eq("user_id", userId).eq("track_id", "it-bank").eq("chapter_slug", chapter.slug)
      .order("created_at", { ascending: true });
    if (attemptsError) return { error: "Your open mistakes could not be verified." } as const;
    const history: MistakeAttempt[] = (previousAttempts ?? []).map((row) => ({
      createdAt: row.created_at,
      answers: Array.isArray(row.answers_snapshot) ? row.answers_snapshot.flatMap((entry) => {
        if (typeof entry !== "object" || entry === null || !("id" in entry) || typeof entry.id !== "string" ||
          !("selectedIndex" in entry) || !(entry.selectedIndex === null || typeof entry.selectedIndex === "number") ||
          !("correctIndex" in entry) || typeof entry.correctIndex !== "number") return [];
        return [{ id: entry.id, selectedIndex: entry.selectedIndex, correctIndex: entry.correctIndex }];
      }) : [],
    }));
    const openIds = deriveOpenMistakes(history);
    if (verified.some((item) => !openIds.has(item.id))) return { error: "This review includes a question that is no longer an open mistake." } as const;
  }

  const scoringQuestions = verified.map((item) => {
    const shown = parsed.data.shownOptions[item.id];
    if (!shown || shown.length !== item.options.length || new Set(shown).size !== shown.length || shown.some((option) => !item.options.includes(option))) {
      throw new Error("Submitted option order is invalid.");
    }
    const correctOption = item.options[item.correctIndex];
    if (typeof correctOption !== "string") throw new Error("Question bank answer is invalid.");
    return { id: item.id, correctIndex: shown.indexOf(correctOption) };
  });
  const scoringAnswers: Record<string, number | null> = {};
  for (const id of parsed.data.questionIds) {
    const answer = parsed.data.answers[id] ?? null;
    const options = parsed.data.shownOptions[id];
    if (!options || (answer !== null && answer >= options.length)) return { error: "An answer is outside the available options." } as const;
    scoringAnswers[id] = answer;
  }
  const result = scoreMcqAttempt(scoringQuestions, scoringAnswers, parsed.data.negativeMark);
  const snapshot = verified.map((item, index) => ({
    id: item.id,
    submissionId: parsed.data.submissionId,
    subtopicSlug: item.subtopicSlug,
    question: item.question,
    options: parsed.data.shownOptions[item.id],
    selectedIndex: parsed.data.answers[item.id] ?? null,
    correctIndex: scoringQuestions[index]?.correctIndex ?? 0,
    explanation: item.explanation,
  }));
  const { data: attempt, error } = await supabase.from("mcq_attempts").insert({
    user_id: userId,
    track_id: "it-bank",
    chapter_slug: chapter.slug,
    mode: parsed.data.mode,
    total_questions: selected.length,
    correct_count: result.correctCount,
    wrong_count: result.wrongCount,
    skipped_count: result.skippedCount,
    score: result.score,
    max_score: result.maxScore,
    negative_mark: parsed.data.negativeMark,
    time_limit_seconds: parsed.data.timeLimitSeconds,
    time_taken_seconds: parsed.data.timeTakenSeconds,
    wrong_question_ids: result.wrongQuestionIds,
    answers_snapshot: snapshot,
  }).select("id, attempt_number").single();
  if (error || !attempt) return { error: "Your attempt could not be saved. Please try submitting once more." } as const;

  const { error: activityError } = await supabase.rpc("record_activity");
  if (activityError) return { error: "Your attempt was saved, but activity could not be updated." } as const;
  return {
    attemptId: attempt.id,
    attemptNumber: attempt.attempt_number,
    review: snapshot,
    score: result.score,
    correct: result.correctCount,
    wrong: result.wrongCount,
    skipped: result.skippedCount,
  } as const;
}
