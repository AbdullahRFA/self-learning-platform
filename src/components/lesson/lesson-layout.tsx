import type { ReactNode } from "react";

export interface LessonSection {
  concept: ReactNode;
  visualize: ReactNode;
  workedExamples: ReactNode;
  practice: ReactNode;
}

const sections = [
  ["concept", "Concept"],
  ["visualize", "Visualize"],
  ["workedExamples", "Worked Examples"],
  ["practice", "Practice"],
] as const;

export function LessonLayout({ sections: content }: { sections: LessonSection }) {
  return (
    <div className="space-y-10">
      {sections.map(([key, title], index) => (
        <section aria-labelledby={`lesson-${key}`} className="scroll-mt-8" key={key}>
          <h2 className="mb-4 text-2xl font-bold" id={`lesson-${key}`}>
            <span className="mr-2 text-sm font-semibold text-accent">{index + 1}.</span>{title}
          </h2>
          <div className="space-y-4">{content[key]}</div>
        </section>
      ))}
    </div>
  );
}

export function Definition({ term, children }: { term: string; children: ReactNode }) {
  return <aside className="rounded-xl border-l-4 border-accent bg-surface-muted p-4"><strong>{term}</strong><div className="mt-1">{children}</div></aside>;
}

export function ComparisonTable({ caption, headers, rows }: { caption: string; headers: readonly string[]; rows: readonly (readonly string[])[] }) {
  return <div className="overflow-x-auto rounded-xl border border-border"><table className="w-full min-w-[32rem] border-collapse text-left text-sm"><caption className="p-3 text-left font-semibold">{caption}</caption><thead className="bg-surface-muted"><tr>{headers.map((header) => <th className="p-3" key={header} scope="col">{header}</th>)}</tr></thead><tbody>{rows.map((row, index) => <tr className="border-t border-border" key={`${index}-${row[0]}`}>{row.map((cell, cellIndex) => <td className="p-3 align-top" key={`${cellIndex}-${cell}`}>{cell}</td>)}</tr>)}</tbody></table></div>;
}

export function ExamTip({ children }: { children: ReactNode }) {
  return <aside className="rounded-xl border border-warning/40 bg-surface-muted p-4"><p className="font-semibold text-[var(--warning)]">Exam tip</p><div className="mt-1">{children}</div></aside>;
}

export function WorkedExample({ problem, steps, answer }: { problem: ReactNode; steps: readonly ReactNode[]; answer: ReactNode }) {
  return <article className="rounded-2xl border border-border bg-surface p-5"><h3 className="text-lg font-semibold">Worked example</h3><div className="mt-3"><strong>Problem</strong><div>{problem}</div></div><ol className="my-4 list-decimal space-y-2 pl-6">{steps.map((step, index) => <li key={index}>{step}</li>)}</ol><div className="rounded-lg bg-surface-muted p-3"><strong>Answer</strong><div>{answer}</div></div></article>;
}
