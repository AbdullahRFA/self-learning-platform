import type { Metadata } from "next";
import Link from "next/link";

import { syllabusRegistry } from "@/content/it-bank/syllabus-registry";

export const metadata: Metadata = {
  title: "IT Bank chapters",
  description: "Choose a chapter from the IT Bank exam preparation syllabus.",
};

export default function ItBankPage() {
  return (
    <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      <Link className="w-fit text-sm font-semibold text-accent hover:underline" href="/dashboard">
        ← Dashboard
      </Link>
      <p className="mt-8 text-sm font-semibold text-accent">IT Bank preparation</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Choose a chapter</h1>
      <p className="mt-3 max-w-2xl text-muted">Work through all 30 chapters and 169 sub-topics at your own pace.</p>

      <ol className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {syllabusRegistry.map((chapter) => (
          <li key={chapter.slug}>
            <Link
              className="group flex h-full min-h-44 flex-col rounded-2xl border border-border bg-surface p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-md focus-visible:outline-offset-4 sm:p-6"
              href={`/it-bank/${chapter.slug}`}
            >
              <div className="flex items-start justify-between gap-3">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-surface-muted text-sm font-bold text-accent">
                  {String(chapter.number).padStart(2, "0")}
                </span>
                {chapter.highYield ? (
                  <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
                    High-yield
                  </span>
                ) : null}
              </div>
              <h2 className="mt-4 text-lg font-semibold leading-snug group-hover:text-accent">{chapter.title}</h2>
              <div className="mt-auto flex items-end justify-between gap-3 pt-4 text-sm text-muted">
                <span>{chapter.subtopics.length} sub-topics</span>
                <span aria-label="Completion status: not started" className="rounded-full bg-surface-muted px-2.5 py-1 text-xs font-medium">
                  Not started
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ol>
    </main>
  );
}
