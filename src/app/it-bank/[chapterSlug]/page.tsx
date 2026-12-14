import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { getChapter, syllabusRegistry } from "@/content/it-bank/syllabus-registry";

type ChapterPageProps = PageProps<"/it-bank/[chapterSlug]">;

export function generateStaticParams() {
  return syllabusRegistry.map((chapter) => ({ chapterSlug: chapter.slug }));
}

export async function generateMetadata({ params }: ChapterPageProps): Promise<Metadata> {
  const { chapterSlug } = await params;
  const chapter = getChapter(chapterSlug);
  return chapter
    ? { title: `${chapter.title} | IT Bank`, description: `Study ${chapter.title} and its ${chapter.subtopics.length} sub-topics.` }
    : { title: "Chapter not found" };
}

export default async function ChapterPage({ params }: ChapterPageProps) {
  const { chapterSlug } = await params;
  const chapter = getChapter(chapterSlug);
  if (!chapter) notFound();

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 py-10 sm:px-6 sm:py-12">
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <Link className="font-semibold text-accent hover:underline" href="/it-bank">IT Bank</Link>
        <span aria-hidden="true" className="mx-2">/</span>
        <span aria-current="page">{chapter.title}</span>
      </nav>
      <div className="mt-8 flex flex-wrap items-start justify-between gap-5">
        <div>
          <p className="text-sm font-semibold text-accent">Chapter {String(chapter.number).padStart(2, "0")}</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{chapter.title}</h1>
          <p className="mt-3 text-muted">{chapter.subtopics.length} sub-topics in this chapter</p>
        </div>
        {chapter.highYield ? (
          <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-sm font-semibold text-accent">High-yield</span>
        ) : null}
      </div>

      <section aria-labelledby="chapter-actions" className="mt-8 rounded-2xl border border-border bg-surface p-5 sm:p-6">
        <h2 className="text-lg font-semibold" id="chapter-actions">Chapter tools</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          <button className="min-h-11 rounded-xl border border-border px-4 py-2 text-sm font-semibold text-muted" disabled title="Chapter completion tracking is coming in a later update">
            Mark complete · Coming soon
          </button>
          <button aria-label="MCQ exam coming soon" className="min-h-11 cursor-not-allowed rounded-xl bg-surface-muted px-4 py-2 text-sm font-semibold text-muted" disabled>
            MCQ exam · Coming soon
          </button>
          <button aria-label="Written exam coming soon" className="min-h-11 cursor-not-allowed rounded-xl bg-surface-muted px-4 py-2 text-sm font-semibold text-muted" disabled>
            Written exam · Coming soon
          </button>
        </div>
      </section>

      <section aria-labelledby="subtopics-heading" className="mt-8">
        <h2 className="text-xl font-bold" id="subtopics-heading">Sub-topics</h2>
        <ol className="mt-4 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-surface">
          {chapter.subtopics.map((subtopic) => (
            <li key={subtopic.slug}>
              <Link className="flex min-h-16 items-center gap-4 px-4 py-3 transition hover:bg-surface-muted/70 focus-visible:outline-offset-[-3px] sm:px-5" href={`/it-bank/${chapter.slug}/${subtopic.slug}`}>
                <span className="w-12 shrink-0 text-sm font-semibold text-muted">{chapter.number}.{subtopic.number}</span>
                <span className="min-w-0 flex-1 font-medium">{subtopic.title}</span>
                <span className="text-sm font-semibold text-accent" aria-hidden="true">Read <span>→</span></span>
              </Link>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
