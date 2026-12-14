import type { Metadata } from "next";
import { PublicFooter } from "@/components/layout/public-footer";
import { PublicHeader } from "@/components/layout/public-header";
import { syllabusRegistry } from "@/content/it-bank/syllabus-registry";

export const metadata: Metadata = {
  title: "IT Bank Exam Syllabus",
  description:
    "Browse all 30 chapters and 169 sub-topics in the IT Bank exam preparation syllabus.",
  openGraph: {
    title: "IT Bank Exam Syllabus — BankPrep",
    description:
      "A read-only preview of the IT Bank preparation syllabus, organized by chapter and sub-topic.",
    type: "website",
  },
};

const subtopicCount = syllabusRegistry.reduce(
  (total, chapter) => total + chapter.subtopics.length,
  0,
);

export default function SyllabusPage() {
  return (
    <>
      <PublicHeader />
      <main className="flex-1">
        <section className="border-b border-border bg-surface">
          <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
              Explore the IT Bank track
            </p>
            <h1 className="mt-3 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
              IT Bank syllabus
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-muted">
              Browse the topics covered in the preparation path for Bangladesh
              Bank and Combined Bank IT exams. Expand a chapter to see its
              sub-topics.
            </p>
            <p className="mt-6 text-sm font-medium text-muted">
              {syllabusRegistry.length} chapters
              <span aria-hidden="true" className="mx-2">
                ·
              </span>
              {subtopicCount} sub-topics
            </p>
          </div>
        </section>

        <section
          aria-labelledby="chapter-list-title"
          className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8"
        >
          <h2 className="sr-only" id="chapter-list-title">
            Chapters and sub-topics
          </h2>
          <div className="space-y-3">
            {syllabusRegistry.map((chapter) => (
              <details
                className="group rounded-2xl border border-border bg-surface open:shadow-sm"
                key={chapter.slug}
              >
                <summary className="flex min-h-20 cursor-pointer list-none items-center gap-3 rounded-2xl px-4 py-4 hover:bg-surface-muted/60 focus-visible:outline-offset-[-3px] sm:gap-5 sm:px-6">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-surface-muted text-sm font-bold text-accent sm:size-12">
                    {String(chapter.number).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold leading-snug sm:text-lg">
                      {chapter.title}
                    </span>
                    <span className="mt-1 block text-sm text-muted">
                      {chapter.subtopics.length} sub-topics
                    </span>
                  </span>
                  {chapter.highYield ? (
                    <span className="hidden rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-semibold text-accent sm:inline-flex">
                      High-yield
                    </span>
                  ) : null}
                  <span
                    aria-hidden="true"
                    className="ml-1 shrink-0 text-xl leading-none text-muted transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <ol className="grid gap-x-8 border-t border-border px-4 py-3 sm:grid-cols-2 sm:px-6 sm:py-4">
                  {chapter.subtopics.map((subtopic) => (
                    <li
                      className="flex gap-3 border-b border-border/70 py-3 text-sm last:border-b-0 sm:odd:border-b sm:even:border-b"
                      key={subtopic.slug}
                    >
                      <span className="w-10 shrink-0 font-medium text-muted">
                        {chapter.number}.{subtopic.number}
                      </span>
                      <span className="text-foreground">{subtopic.title}</span>
                    </li>
                  ))}
                </ol>
              </details>
            ))}
          </div>
          <p className="mt-8 rounded-2xl bg-surface-muted p-5 text-sm leading-6 text-muted">
            This page is a syllabus preview. Sign in or create an account to
            continue when the learning materials are available.
          </p>
        </section>
      </main>
      <PublicFooter />
    </>
  );
}
