"use client";

import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import type { AnalyticsSummary } from "@/features/analytics/aggregation";

const colors = ["#2563eb", "#059669", "#d97706", "#9333ea", "#dc2626", "#0891b2"];

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en", { month: "short", day: "numeric", timeZone: "Asia/Dhaka" }).format(new Date(date));
}

export function AnalyticsChartsView({ summary }: { summary: AnalyticsSummary }) {
  const chapters = [...new Set(summary.scoreTrend.map((point) => point.chapterSlug))];
  const points = summary.scoreTrend.map((point) => ({
    date: point.date,
    label: `${point.chapterTitle} · attempt ${point.attempt}`,
    [point.chapterSlug]: point.percentage,
  }));

  return <section aria-label="Performance charts and summary" className="grid gap-4 sm:grid-cols-2">
    <article className="rounded-2xl border border-border bg-surface p-5">
      <h2 className="text-sm font-medium text-muted">Overall accuracy</h2>
      <p className="mt-2 text-2xl font-bold">{summary.accuracy === null ? "No attempts yet" : `${summary.accuracy.toFixed(1)}%`}</p>
      <p className="mt-1 text-sm text-muted">Correct answers divided by answered practice and MCQ exam questions.</p>
    </article>
    <article className="rounded-2xl border border-border bg-surface p-5">
      <h2 className="text-sm font-medium text-muted">Average time per MCQ</h2>
      <p className="mt-2 text-2xl font-bold">{summary.averageSecondsPerMcq === null ? "No exams yet" : `${summary.averageSecondsPerMcq.toFixed(1)} seconds`}</p>
      <p className="mt-1 text-sm text-muted">Exam time divided by the number of exam questions.</p>
    </article>
    <article aria-labelledby="score-trend-heading" className="rounded-2xl border border-border bg-surface p-5 sm:col-span-2">
      <h2 id="score-trend-heading" className="text-lg font-bold">MCQ exam score over time</h2>
      <p className="mt-1 text-sm text-muted">Each point shows a chapter exam retake. Scores exclude mistake review.</p>
      {points.length ? <>
        <div className="mt-5 h-72 w-full" role="img" aria-label="Line chart of exam score percentages over time, grouped by chapter">
          <ResponsiveContainer height="100%" width="100%">
            <LineChart data={points} margin={{ top: 8, right: 12, bottom: 8, left: -16 }}>
              <CartesianGrid stroke="var(--color-border)" strokeDasharray="3 3" />
              <XAxis dataKey="date" tickFormatter={formatDate} minTickGap={24} tick={{ fill: "var(--color-muted)", fontSize: 12 }} />
              <YAxis domain={[0, 100]} unit="%" tick={{ fill: "var(--color-muted)", fontSize: 12 }} />
              <Tooltip labelFormatter={(label) => formatDate(String(label))} formatter={(value, name) => [`${Number(value).toFixed(1)}%`, summary.scoreTrend.find((point) => point.chapterSlug === name)?.chapterTitle ?? String(name)]} />
              {chapters.map((slug, index) => <Line key={slug} connectNulls={false} dataKey={slug} dot={{ r: 4 }} name={summary.scoreTrend.find((point) => point.chapterSlug === slug)?.chapterTitle ?? slug} stroke={colors[index % colors.length] ?? "#2563eb"} strokeWidth={2} type="linear" />)}
            </LineChart>
          </ResponsiveContainer>
        </div>
        <details className="mt-3 rounded-xl border border-border p-3">
          <summary className="min-h-11 cursor-pointer py-2 font-semibold">View score history as a table</summary>
          <div className="mt-2 overflow-x-auto">
            <table className="w-full min-w-96 text-left text-sm">
              <thead><tr className="border-b border-border text-muted"><th className="p-2">Date</th><th className="p-2">Chapter</th><th className="p-2">Attempt</th><th className="p-2">Score</th></tr></thead>
              <tbody>{summary.scoreTrend.map((point) => <tr className="border-b border-border last:border-0" key={`${point.chapterSlug}-${point.attempt}-${point.date}`}>
                <td className="p-2">{formatDate(point.date)}</td><td className="p-2">{point.chapterTitle}</td><td className="p-2">{point.attempt}</td><td className="p-2">{point.percentage.toFixed(1)}%</td>
              </tr>)}</tbody>
            </table>
          </div>
        </details>
      </> : <p className="mt-5 rounded-xl border border-dashed border-border p-6 text-sm text-muted">Complete an MCQ exam to see your score trend.</p>}
    </article>
    <article aria-labelledby="mastery-heading" className="rounded-2xl border border-border bg-surface p-5 sm:col-span-2">
      <h2 id="mastery-heading" className="text-lg font-bold">Chapter mastery</h2>
      <p className="mt-1 text-sm text-muted">Based on accuracy across your latest three exam attempts per chapter. Mistake review is excluded.</p>
      <ul aria-label="Chapter mastery heatmap" className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {summary.mastery.map((chapter) => {
          const tone = chapter.status === "Strong"
            ? "border-emerald-700 bg-emerald-100 text-emerald-950 dark:border-emerald-300 dark:bg-emerald-950 dark:text-emerald-100"
            : chapter.status === "Average"
              ? "border-amber-700 bg-amber-100 text-amber-950 dark:border-amber-300 dark:bg-amber-950 dark:text-amber-100"
              : chapter.status === "Weak"
                ? "border-rose-700 bg-rose-100 text-rose-950 dark:border-rose-300 dark:bg-rose-950 dark:text-rose-100"
                : "border-border bg-background text-foreground";
          return <li className={`min-h-28 rounded-xl border p-3 ${tone}`} key={chapter.chapterSlug}>
            <p className="text-sm font-semibold">{chapter.chapterTitle}</p>
            <p className="mt-2 text-xs font-bold">{chapter.status}</p>
            <p className="mt-1 text-xs">{chapter.accuracy === null ? "No exam attempts" : `${chapter.accuracy.toFixed(1)}% accuracy · ${chapter.attempts} ${chapter.attempts === 1 ? "attempt" : "attempts"}`}</p>
          </li>;
        })}
      </ul>
      <details className="mt-4 rounded-xl border border-border p-3">
        <summary className="min-h-11 cursor-pointer py-2 font-semibold">View mastery as a table</summary>
        <div className="mt-2 overflow-x-auto">
          <table className="w-full min-w-96 text-left text-sm">
            <thead><tr className="border-b border-border text-muted"><th className="p-2">Chapter</th><th className="p-2">Mastery</th><th className="p-2">Accuracy</th><th className="p-2">Exam attempts</th></tr></thead>
            <tbody>{summary.mastery.map((chapter) => <tr className="border-b border-border last:border-0" key={chapter.chapterSlug}>
              <td className="p-2">{chapter.chapterTitle}</td><td className="p-2">{chapter.status}</td><td className="p-2">{chapter.accuracy === null ? "—" : `${chapter.accuracy.toFixed(1)}%`}</td><td className="p-2">{chapter.attempts}</td>
            </tr>)}</tbody>
          </table>
        </div>
      </details>
    </article>
  </section>;
}
