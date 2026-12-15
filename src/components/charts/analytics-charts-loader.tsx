import type { AnalyticsSummary } from "@/features/analytics/aggregation";

export function AnalyticsCharts({ summary }: { summary: AnalyticsSummary }) {
  return <section aria-label="Performance summary" className="grid gap-4 sm:grid-cols-3">
    <article className="rounded-2xl border border-border bg-surface p-5">
      <h2 className="text-sm font-medium text-muted">Overall accuracy</h2>
      <p className="mt-2 text-2xl font-bold">{summary.accuracy === null ? "—" : `${summary.accuracy.toFixed(1)}%`}</p>
    </article>
    <article className="rounded-2xl border border-border bg-surface p-5 sm:col-span-2">
      <h2 className="text-sm font-medium text-muted">Average time per MCQ</h2>
      <p className="mt-2 text-2xl font-bold">{summary.averageSecondsPerMcq === null ? "—" : `${summary.averageSecondsPerMcq.toFixed(1)} seconds`}</p>
    </article>
    <article className="rounded-2xl border border-border bg-surface p-5 sm:col-span-3">
      <h2 className="text-lg font-bold">Exam score history</h2>
      {summary.scoreTrend.length ? <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {summary.scoreTrend.map((point) => <li key={`${point.chapterSlug}-${point.attempt}-${point.date}`} className="rounded-xl bg-background p-3 text-sm">
          <span className="font-medium">{point.chapterTitle}, attempt {point.attempt}</span>
          <span className="block text-muted">{point.percentage.toFixed(1)}% · {new Intl.DateTimeFormat("en", { dateStyle: "medium", timeZone: "Asia/Dhaka" }).format(new Date(point.date))}</span>
        </li>)}
      </ul> : <p className="mt-2 text-sm text-muted">Complete an MCQ exam to see your score trend.</p>}
    </article>
  </section>;
}
