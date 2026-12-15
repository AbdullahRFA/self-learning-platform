import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { McqExam, type PublicMcq } from "@/components/exam/mcq-exam";
import { chapterLoaders } from "@/content/it-bank/chapter-loaders";
import { getChapter } from "@/content/it-bank/syllabus-registry";
import { requireAuthenticatedUser } from "@/lib/supabase/dal";
import { createSupabaseServerClient } from "@/lib/supabase/server";

type Props = PageProps<"/it-bank/[chapterSlug]/mcq-exam">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { chapterSlug } = await params;
  const chapter = getChapter(chapterSlug);
  return { title: chapter ? `MCQ exam · ${chapter.title} | IT Bank` : "MCQ exam not found" };
}

export default function McqExamPage({ params }: Props) {
  return <Suspense fallback={<main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 sm:py-12"><p role="status">Loading exam…</p></main>}><ExamContent params={params} /></Suspense>;
}

async function ExamContent({ params }: Pick<Props, "params">) {
  const { chapterSlug } = await params;
  const chapter = getChapter(chapterSlug);
  if (!chapter) notFound();
  const user = await requireAuthenticatedUser();
  const [content, supabase] = await Promise.all([chapterLoaders[chapter.slug]?.(), createSupabaseServerClient()]);
  const bank = content?.mcqs ?? [];
  const publicQuestions: PublicMcq[] = bank.map(({ id, subtopicSlug, question, options }) => ({ id, subtopicSlug, question, options }));
  const { data: history, error } = await supabase.from("mcq_attempts")
    .select("id, attempt_number, score, max_score, created_at")
    .eq("user_id", user.id).eq("track_id", "it-bank").eq("chapter_slug", chapter.slug).eq("mode", "exam")
    .order("attempt_number", { ascending: false }).limit(10);

  return <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 sm:py-12">
    <nav aria-label="Breadcrumb" className="text-sm text-muted"><Link className="font-semibold text-accent hover:underline" href="/it-bank">IT Bank</Link><span aria-hidden="true" className="mx-2">/</span><Link className="font-semibold text-accent hover:underline" href={`/it-bank/${chapter.slug}`}>{chapter.title}</Link><span aria-hidden="true" className="mx-2">/</span><span aria-current="page">MCQ exam</span></nav>
    <h1 className="mt-7 text-3xl font-bold tracking-tight sm:text-4xl">{chapter.title} · MCQ exam</h1>
    {error ? <p className="mt-4 rounded-xl border border-red-500/40 p-4 text-sm" role="alert">Attempt history is temporarily unavailable.</p> : null}
    <McqExam chapterSlug={chapter.slug} chapterTitle={chapter.title} questions={publicQuestions} history={history ?? []} />
  </main>;
}
