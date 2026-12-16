"use client";

import { useState } from "react";

import { McqExam } from "./mcq-exam";
import type { getMistakeNotebook } from "@/features/mistakes/data";

type MistakeGroups = Awaited<ReturnType<typeof getMistakeNotebook>>;

export function MistakeNotebook({ groups }: { groups: MistakeGroups }) {
  const [activeChapter, setActiveChapter] = useState<string | null>(null);
  return <div className="mt-8 space-y-5">
    {groups.map((group) => <section aria-labelledby={`mistakes-${group.chapterSlug}`} className="rounded-2xl border border-border bg-surface p-5 sm:p-6" key={group.chapterSlug}>
      <div className="flex flex-wrap items-baseline justify-between gap-2"><h2 className="text-xl font-bold" id={`mistakes-${group.chapterSlug}`}>{group.chapterTitle}</h2><p className="text-sm text-muted">{group.questions.length} {group.questions.length === 1 ? "open mistake" : "open mistakes"}</p></div>
      <ol className="mt-4 space-y-3">{group.questions.map((question) => <li className="rounded-xl border border-border p-4" key={question.id}><p className="text-xs font-medium text-accent">{question.subtopicSlug}</p><p className="mt-1 font-medium">{question.question}</p></li>)}</ol>
      <button className="mt-4 min-h-11 rounded-xl bg-accent px-4 py-2 font-semibold text-white focus-visible:outline-offset-2" onClick={() => setActiveChapter(activeChapter === group.chapterSlug ? null : group.chapterSlug)} type="button">{activeChapter === group.chapterSlug ? "Close practice" : "Practice My Mistakes"}</button>
      {activeChapter === group.chapterSlug ? <div className="mt-5 border-t border-border pt-5"><McqExam chapterSlug={group.chapterSlug} chapterTitle={group.chapterTitle} history={[]} mode="mistake_review" questions={group.questions} /></div> : null}
    </section>)}
  </div>;
}
