import type { getMistakeNotebook } from "@/features/mistakes/data";

type MistakeGroups = Awaited<ReturnType<typeof getMistakeNotebook>>;

export function MistakeNotebook({ groups }: { groups: MistakeGroups }) {
  return <div className="mt-8 space-y-5">
    {groups.map((group) => <section aria-labelledby={`mistakes-${group.chapterSlug}`} className="rounded-2xl border border-border bg-surface p-5 sm:p-6" key={group.chapterSlug}>
      <div className="flex flex-wrap items-baseline justify-between gap-2"><h2 className="text-xl font-bold" id={`mistakes-${group.chapterSlug}`}>{group.chapterTitle}</h2><p className="text-sm text-muted">{group.questions.length} {group.questions.length === 1 ? "open mistake" : "open mistakes"}</p></div>
      <ol className="mt-4 space-y-3">{group.questions.map((question) => <li className="rounded-xl border border-border p-4" key={question.id}><p className="text-xs font-medium text-accent">{question.subtopicSlug}</p><p className="mt-1 font-medium">{question.question}</p></li>)}</ol>
    </section>)}
  </div>;
}
