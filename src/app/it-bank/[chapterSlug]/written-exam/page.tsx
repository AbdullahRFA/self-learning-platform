import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { WrittenExam } from "@/components/exam/written-exam";
import { chapterLoaders } from "@/content/it-bank/chapter-loaders";
import { getChapter } from "@/content/it-bank/syllabus-registry";
import { requireAuthenticatedUser } from "@/lib/supabase/dal";
import { createSupabaseServerClient } from "@/lib/supabase/server";

type Props = PageProps<"/it-bank/[chapterSlug]/written-exam">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { chapterSlug } = await params;
  const chapter = getChapter(chapterSlug);
  return {
    title: chapter
      ? `Written exam · ${chapter.title} | IT Bank`
      : "Written exam not found",
  };
}

export default function WrittenExamPage({ params }: Props) {
  return (
    <Suspense
      fallback={
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10">
          <p role="status">Loading written exam…</p>
        </main>
      }
    >
      <ExamContent params={params} />
    </Suspense>
  );
}

async function ExamContent({ params }: Pick<Props, "params">) {
  const { chapterSlug } = await params;
  const chapter = getChapter(chapterSlug);
  if (!chapter) notFound();
  const user = await requireAuthenticatedUser();
  const [content, supabase] = await Promise.all([
    chapterLoaders[chapter.slug]?.(),
    createSupabaseServerClient(),
  ]);
  const { data: history, error } = await supabase
    .from("written_attempts")
    .select("id, attempt_number, self_assessed_score, max_score, created_at")
    .eq("user_id", user.id)
    .eq("track_id", "it-bank")
    .eq("chapter_slug", chapter.slug)
    .order("attempt_number", { ascending: false })
    .limit(10);
  const questions = (content?.written ?? []).map(({ id, marks, question }) => ({
    id,
    marks,
    question,
  }));
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 sm:py-12">
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <Link
          className="font-semibold text-accent hover:underline"
          href="/it-bank"
        >
          IT Bank
        </Link>
        <span aria-hidden="true" className="mx-2">
          /
        </span>
        <Link
          className="font-semibold text-accent hover:underline"
          href={`/it-bank/${chapter.slug}`}
        >
          {chapter.title}
        </Link>
        <span aria-hidden="true" className="mx-2">
          /
        </span>
        <span aria-current="page">Written exam</span>
      </nav>
      <h1 className="mt-7 text-3xl font-bold tracking-tight sm:text-4xl">
        {chapter.title} · Written exam
      </h1>
      {error ? (
        <p
          className="mt-4 rounded-xl border border-red-500/40 p-4 text-sm"
          role="alert"
        >
          Attempt history is temporarily unavailable.
        </p>
      ) : null}
      <WrittenExam
        chapterSlug={chapter.slug}
        chapterTitle={chapter.title}
        questions={questions}
        history={history ?? []}
      />
    </main>
  );
}
