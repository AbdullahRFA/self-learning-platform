import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { getChapter } from "@/content/it-bank/syllabus-registry";
import { requireAuthenticatedUser } from "@/lib/supabase/dal";
import { createSupabaseServerClient } from "@/lib/supabase/server";

type Props = PageProps<"/it-bank/[chapterSlug]/written-exam/[attemptId]">;
type RouteParams = Pick<Props, "params">;
type Answer = {
  id: string;
  question: string;
  marks: number;
  answer: string;
  files: string[];
  modelAnswer: string;
  rubric: { criterion: string; points: number }[];
  criterionScores?: number[];
  selfScore?: number;
};

export default function WrittenAttemptPage({ params }: RouteParams) {
  return (
    <Suspense
      fallback={
        <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10 sm:px-6">
          <p role="status">Loading written attempt…</p>
        </main>
      }
    >
      <AttemptContent params={params} />
    </Suspense>
  );
}

async function AttemptContent({ params }: RouteParams) {
  const { chapterSlug, attemptId } = await params;
  const chapter = getChapter(chapterSlug);
  if (!chapter) notFound();
  const user = await requireAuthenticatedUser();
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("written_attempts")
    .select(
      "attempt_number, written_answers, self_assessed_score, max_score, created_at",
    )
    .eq("id", attemptId)
    .eq("user_id", user.id)
    .eq("chapter_slug", chapter.slug)
    .maybeSingle();
  if (error || !data) notFound();
  const answers = Array.isArray(data.written_answers)
    ? (data.written_answers as Answer[])
    : [];
  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10 sm:px-6">
      <Link
        className="text-sm font-semibold text-accent underline"
        href={`/it-bank/${chapter.slug}/written-exam`}
      >
        ← Written exam history
      </Link>
      <h1 className="mt-6 text-3xl font-bold">
        {chapter.title} · Attempt {data.attempt_number}
      </h1>
      <p className="mt-2 text-sm text-muted">
        Self-assessed score: {data.self_assessed_score ?? "Not graded"} /{" "}
        {data.max_score}
      </p>
      <ol className="mt-6 space-y-5">
        {answers.map((item, index) => (
          <li
            className="rounded-2xl border border-border bg-surface p-5"
            key={item.id}
          >
            <h2 className="font-semibold">
              {index + 1}. {item.question} ({item.marks} marks)
            </h2>
            <p className="mt-3 whitespace-pre-wrap text-sm">
              Your answer: {item.answer || "No text response"}
            </p>
            {item.files.map((path) => (
              <a
                className="mt-2 block break-all text-sm text-accent underline"
                href={`/api/written-file?path=${encodeURIComponent(path)}`}
                key={path}
              >
                Open uploaded file
              </a>
            ))}
            <h3 className="mt-4 font-semibold">Model answer</h3>
            <p className="mt-2 whitespace-pre-wrap text-sm">
              {item.modelAnswer}
            </p>
            <h3 className="mt-4 font-semibold">Rubric</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
              {item.rubric.map((criterion, criterionIndex) => (
                <li key={criterionIndex}>
                  {criterion.criterion} — {criterion.points} points
                  {item.criterionScores
                    ? ` · awarded ${item.criterionScores[criterionIndex] ?? 0}`
                    : ""}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </main>
  );
}
