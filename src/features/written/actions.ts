"use server";

import { z } from "zod";

import { chapterLoaders } from "@/content/it-bank/chapter-loaders";
import { getChapter } from "@/content/it-bank/syllabus-registry";
import { requireAuthenticatedUser } from "@/lib/supabase/dal";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import {
  isOwnedWrittenPath,
  matchesWrittenFileSignature,
  writtenGradeSchema,
  writtenSubmitSchema,
  writtenUploadMetadataSchema,
} from "./validation";

const allowed = new Map([
  ["image/jpeg", "jpg"],
  ["image/png", "png"],
  ["image/webp", "webp"],
  ["application/pdf", "pdf"],
]);

export async function createWrittenUpload(input: unknown) {
  const parsed = writtenUploadMetadataSchema.safeParse(input);
  if (!parsed.success)
    return {
      error: "Choose a JPG, PNG, WebP, or PDF file no larger than 5 MB.",
    } as const;
  const user = await requireAuthenticatedUser();
  const chapter = getChapter(parsed.data.chapterSlug);
  const content = chapter && (await chapterLoaders[chapter.slug]?.());
  if (
    !chapter ||
    !content?.written?.some((item) => item.id === parsed.data.questionId)
  )
    return { error: "This question could not be verified." } as const;
  const expectedExt = allowed.get(parsed.data.contentType);
  if (!expectedExt)
    return { error: "The file type is not supported." } as const;
  const path = `${user.id}/${crypto.randomUUID()}/${parsed.data.questionId}.${expectedExt}`;
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.storage
    .from("written-answers")
    .createSignedUploadUrl(path, { upsert: false });
  if (error || !data)
    return { error: "A secure upload link could not be created." } as const;
  return { path, token: data.token } as const;
}

export async function submitWrittenAttempt(input: unknown) {
  const parsed = writtenSubmitSchema.safeParse(input);
  if (!parsed.success)
    return { error: "Written exam submission is invalid." } as const;
  const user = await requireAuthenticatedUser();
  const chapter = getChapter(parsed.data.chapterSlug);
  const content = chapter && (await chapterLoaders[chapter.slug]?.());
  if (!chapter || !content?.written?.length)
    return { error: "This chapter has no written exam yet." } as const;
  const questions = new Map(content.written.map((item) => [item.id, item]));
  const questionIds = new Set([
    ...Object.keys(parsed.data.answers),
    ...Object.keys(parsed.data.files),
  ]);
  if (
    questionIds.size === 0 ||
    [...questionIds].some((id) => !questions.has(id))
  )
    return { error: "Submitted questions could not be verified." } as const;
  const supabase = await createSupabaseServerClient();
  const entries = [];
  for (const id of questionIds) {
    const question = questions.get(id);
    if (!question)
      return { error: "Submitted question could not be verified." } as const;
    const paths = parsed.data.files[id] ?? [];
    for (const path of paths) {
      const segments = path.split("/");
      if (!isOwnedWrittenPath(path, user.id, id))
        return {
          error:
            "An uploaded file does not belong to this account and question.",
        } as const;
      const folder = segments[1];
      const fileName = segments[2];
      if (!folder || !fileName)
        return { error: "An uploaded file path is invalid." } as const;
      const { data: objects, error } = await supabase.storage
        .from("written-answers")
        .list(`${user.id}/${folder}`, { search: fileName });
      const object = objects?.find((item) => item.name === fileName);
      if (
        error ||
        !object ||
        (object.metadata?.size ?? 0) > 5 * 1024 * 1024 ||
        !allowed.has(String(object.metadata?.mimetype ?? ""))
      )
        return { error: "An uploaded file could not be verified." } as const;
      const { data: file, error: downloadError } = await supabase.storage
        .from("written-answers")
        .download(path);
      if (
        downloadError ||
        !file ||
        !matchesWrittenFileSignature(
          new Uint8Array(await file.arrayBuffer()),
          String(object.metadata?.mimetype ?? ""),
        )
      )
        return {
          error: "An uploaded file has an unsupported file type.",
        } as const;
    }
    entries.push({
      id,
      question: question.question,
      marks: question.marks,
      answer: parsed.data.answers[id] ?? "",
      files: paths,
      modelAnswer: question.modelAnswer,
      rubric: question.rubric.map((criterion) => ({ ...criterion })),
    });
  }
  const maxScore = entries.reduce((sum, item) => sum + item.marks, 0);
  const { data: attempt, error } = await supabase
    .from("written_attempts")
    .insert({
      user_id: user.id,
      track_id: "it-bank",
      chapter_slug: chapter.slug,
      written_answers: entries,
      max_score: maxScore,
      time_taken_seconds: parsed.data.timeTakenSeconds,
    })
    .select("id, attempt_number")
    .single();
  if (error || !attempt)
    return {
      error: "Your answers could not be saved. Please try submitting again.",
    } as const;
  const { error: activityError } = await supabase.rpc("record_activity");
  if (activityError)
    return {
      error: "Your answers were saved, but activity could not be updated.",
    } as const;
  return {
    attemptId: attempt.id,
    attemptNumber: attempt.attempt_number,
    maxScore,
    review: entries,
  } as const;
}

export async function gradeWrittenAttempt(input: unknown) {
  const parsed = writtenGradeSchema.safeParse(input);
  if (!parsed.success)
    return { error: "Self-grading data is invalid." } as const;
  const user = await requireAuthenticatedUser();
  const supabase = await createSupabaseServerClient();
  const { data: attempt, error } = await supabase
    .from("written_attempts")
    .select("written_answers")
    .eq("id", parsed.data.attemptId)
    .eq("user_id", user.id)
    .maybeSingle();
  if (error || !attempt || !Array.isArray(attempt.written_answers))
    return { error: "Attempt not found." } as const;
  const answers = attempt.written_answers as {
    id: string;
    marks: number;
    rubric: { criterion: string; points: number }[];
    selfScore?: number;
    criterionScores?: number[];
  }[];
  if (Object.keys(parsed.data.scores).length !== answers.length)
    return { error: "Every question must be graded." } as const;
  let total = 0;
  for (const answer of answers) {
    const scores = parsed.data.scores[answer.id];
    if (
      !scores ||
      scores.length !== answer.rubric.length ||
      scores.some(
        (score, index) => score > (answer.rubric[index]?.points ?? -1),
      )
    )
      return { error: "A criterion score exceeds its valid points." } as const;
    answer.criterionScores = scores;
    answer.selfScore = scores.reduce((sum, score) => sum + score, 0);
    total += answer.selfScore;
  }
  const { error: updateError } = await supabase
    .from("written_attempts")
    .update({ written_answers: answers, self_assessed_score: total })
    .eq("id", parsed.data.attemptId)
    .eq("user_id", user.id);
  if (updateError)
    return { error: "Self-grading could not be saved." } as const;
  return { total } as const;
}

export async function getWrittenFileUrl(path: string) {
  const user = await requireAuthenticatedUser();
  const parsed = z.string().min(1).max(500).safeParse(path);
  if (!parsed.success || !/^[0-9a-f-]{36}\/[0-9a-f-]{36}\/\d{2}-wr-\d{2}\.(jpg|png|webp|pdf)$/.test(parsed.data) || !parsed.data.startsWith(`${user.id}/`))
    return { error: "File not found." } as const;
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.storage
    .from("written-answers")
    .createSignedUrl(parsed.data, 120);
  if (error || !data) return { error: "File not found." } as const;
  return { url: data.signedUrl } as const;
}
