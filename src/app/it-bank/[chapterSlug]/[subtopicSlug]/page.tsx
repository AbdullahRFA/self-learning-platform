import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { chapterLoaders } from "@/content/it-bank/chapter-loaders";
import { ChapterCompletion } from "@/components/progress/chapter-completion";
import { LastVisited } from "@/components/progress/last-visited";
import {
  getChapter,
  getNextSubtopic,
  getPreviousSubtopic,
  getSubtopic,
  syllabusRegistry,
} from "@/content/it-bank/syllabus-registry";

type SubtopicPageProps = PageProps<"/it-bank/[chapterSlug]/[subtopicSlug]">;

export function generateStaticParams() {
  return syllabusRegistry.flatMap((chapter) =>
    chapter.subtopics.map((subtopic) => ({
      chapterSlug: chapter.slug,
      subtopicSlug: subtopic.slug,
    })),
  );
}

export async function generateMetadata({ params }: SubtopicPageProps): Promise<Metadata> {
  const { chapterSlug, subtopicSlug } = await params;
  const chapter = getChapter(chapterSlug);
  const subtopic = getSubtopic(chapterSlug, subtopicSlug);
  return chapter && subtopic
    ? { title: `${subtopic.title} | ${chapter.title}`, description: `Study ${subtopic.title} in ${chapter.title}.` }
    : { title: "Sub-topic not found" };
}

export default async function SubtopicPage({ params }: SubtopicPageProps) {
  const { chapterSlug, subtopicSlug } = await params;
  const chapter = getChapter(chapterSlug);
  const subtopic = getSubtopic(chapterSlug, subtopicSlug);
  if (!chapter || !subtopic) notFound();

  const content = await chapterLoaders[chapter.slug]?.();
  const Lesson = content?.lessons[subtopic.slug];
  const isLastSubtopic = getNextSubtopic(chapter.slug, subtopic.slug) === null;

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 py-10 sm:px-6 sm:py-12">
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <li><Link className="font-semibold text-accent hover:underline" href="/it-bank">IT Bank</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link className="font-semibold text-accent hover:underline" href={`/it-bank/${chapter.slug}`}>{chapter.title}</Link></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page">{subtopic.title}</li>
        </ol>
      </nav>

      <header className="mt-8 border-b border-border pb-6">
        <p className="text-sm font-semibold text-accent">Chapter {chapter.number} · Topic {chapter.number}.{subtopic.number}</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{subtopic.title}</h1>
      </header>
      <LastVisited chapterSlug={chapter.slug} subtopicSlug={subtopic.slug} />

      <article className="min-h-72 py-8">
        {Lesson ? (
          <Lesson />
        ) : (
          <section aria-labelledby="coming-soon-heading" className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
            <p className="text-sm font-semibold text-accent">Lesson in preparation</p>
            <h2 className="mt-2 text-2xl font-bold" id="coming-soon-heading">Lesson coming soon</h2>
            <p className="mt-3 max-w-2xl leading-7 text-muted">This topic is part of the syllabus. Its lesson materials are being prepared.</p>
          </section>
        )}
      </article>

      <SubtopicPagination
        previous={getPreviousSubtopic(chapter.slug, subtopic.slug)}
        next={getNextSubtopic(chapter.slug, subtopic.slug)}
      />
      {isLastSubtopic ? (
        <section aria-labelledby="chapter-completion-heading" className="mt-6 rounded-2xl border border-border bg-surface p-5 sm:p-6">
          <h2 className="mb-3 text-lg font-semibold" id="chapter-completion-heading">End of this chapter</h2>
          <ChapterCompletion chapterSlug={chapter.slug} compact />
        </section>
      ) : null}
    </main>
  );
}

function SubtopicPagination({
  previous,
  next,
}: {
  previous: ReturnType<typeof getPreviousSubtopic>;
  next: ReturnType<typeof getNextSubtopic>;
}) {
  const previousChapter = previous ? getChapter(previous.chapterSlug) : undefined;
  const nextChapter = next ? getChapter(next.chapterSlug) : undefined;

  return (
    <nav aria-label="Sub-topic pagination" className="grid gap-3 border-t border-border pt-5 sm:grid-cols-2">
      {previous ? (
        <Link className="rounded-xl border border-border bg-surface p-4 hover:bg-surface-muted focus-visible:outline-offset-4" href={`/it-bank/${previous.chapterSlug}/${previous.subtopic.slug}`}>
          <span className="block text-xs font-semibold uppercase tracking-wide text-muted">← Previous topic</span>
          {previousChapter ? <span className="mt-1 block text-xs text-muted">{previousChapter.title}</span> : null}
          <span className="mt-1 block font-semibold">{previous.subtopic.title}</span>
        </Link>
      ) : <span />}
      {next ? (
        <Link className="rounded-xl border border-border bg-surface p-4 text-right hover:bg-surface-muted focus-visible:outline-offset-4" href={`/it-bank/${next.chapterSlug}/${next.subtopic.slug}`}>
          <span className="block text-xs font-semibold uppercase tracking-wide text-muted">Next topic →</span>
          {nextChapter ? <span className="mt-1 block text-xs text-muted">{nextChapter.title}</span> : null}
          <span className="mt-1 block font-semibold">{next.subtopic.title}</span>
        </Link>
      ) : <span />}
    </nav>
  );
}
