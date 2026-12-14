"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { ChapterMetadata } from "@/content/it-bank/syllabus-registry";
import { getAllChapterProgress } from "@/features/progress/actions";
import { ProgressBar } from "@/components/ui/progress-bar";

export function ChapterList({ chapters }: { chapters: readonly ChapterMetadata[] }) {
  const [status, setStatus] = useState<Record<string, boolean>>({});
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let active = true;
    getAllChapterProgress().then((rows) => {
      if (active) setStatus(Object.fromEntries(rows.map((row) => [row.chapterSlug, row.completed])));
    }).catch(() => {
      if (active) setFailed(true);
    }).finally(() => {
      if (active) setLoaded(true);
    });
    return () => { active = false; };
  }, []);
  const completedCount = Object.values(status).filter(Boolean).length;

  return (
    <>
      <section aria-label="IT Bank completion" className="mt-6 rounded-2xl border border-border bg-surface p-5">
        <p className="mb-4 text-sm text-muted">{loaded ? `${completedCount} of ${chapters.length} chapters completed` : "Loading your chapter progress…"}</p>
        <ProgressBar value={completedCount} max={chapters.length} label="Chapters completed" showValue />
        {failed ? <p aria-live="polite" className="mt-3 text-sm text-[var(--danger)]">Your progress could not be loaded. Refresh to try again.</p> : null}
      </section>
      <ol className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {chapters.map((chapter) => {
          const completed = status[chapter.slug] ?? false;
          return (
            <li key={chapter.slug}>
              <Link className="group flex h-full min-h-44 flex-col rounded-2xl border border-border bg-surface p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-md focus-visible:outline-offset-4 sm:p-6" href={`/it-bank/${chapter.slug}`}>
                <div className="flex items-start justify-between gap-3">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-surface-muted text-sm font-bold text-accent">{String(chapter.number).padStart(2, "0")}</span>
                  {chapter.highYield ? <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">High-yield</span> : null}
                </div>
                <h2 className="mt-4 text-lg font-semibold leading-snug group-hover:text-accent">{chapter.title}</h2>
                <div className="mt-auto flex items-end justify-between gap-3 pt-4 text-sm text-muted">
                  <span>{chapter.subtopics.length} sub-topics</span>
                  <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${completed ? "bg-accent/10 text-accent" : "bg-surface-muted"}`}>
                    {!loaded ? "Loading…" : failed ? "Unavailable" : completed ? "Completed" : "Not started"}
                  </span>
                </div>
              </Link>
            </li>
          );
        })}
      </ol>
    </>
  );
}
