import type { Metadata } from "next";
import Link from "next/link";

import { AnalyticsCharts } from "@/components/charts/analytics-charts-loader";
import { getAnalyticsData } from "@/features/analytics/data";

export const metadata: Metadata = {
  title: "Analytics and activity",
  description: "Review your exam performance and learning activity.",
};

const activityPageSize = 20;

export default async function AnalyticsPage({ searchParams }: PageProps<"/analytics">) {
  const params = await searchParams;
  const pageParam = Array.isArray(params.page) ? params.page[0] : params.page;
  const page = Math.max(1, Number.parseInt(pageParam ?? "1", 10) || 1);
  const { summary, activity } = await getAnalyticsData();
  const pageCount = Math.max(1, Math.ceil(activity.length / activityPageSize));
  const currentPage = Math.min(page, pageCount);
  const visibleActivity = activity.slice((currentPage - 1) * activityPageSize, currentPage * activityPageSize);

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-8">
      <header>
        <p className="text-sm font-semibold text-accent">Your learning data</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight">Analytics and activity</h1>
        <p className="mt-2 max-w-2xl text-muted">Track your scores, accuracy, and study history across the IT Bank chapters.</p>
      </header>

      <AnalyticsCharts summary={summary} />

      <section aria-labelledby="activity-heading" className="rounded-3xl border border-border bg-surface p-5 sm:p-7">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="activity-heading" className="text-xl font-bold">Activity history</h2>
            <p className="mt-1 text-sm text-muted">Practice, chapter completions, MCQ exams, and written exams, newest first.</p>
          </div>
          <div className="flex flex-wrap items-center gap-3"><Link className="min-h-11 rounded-xl border border-border px-4 py-2 text-sm font-semibold text-accent hover:bg-surface-muted focus-visible:outline-offset-2" href="/analytics/mistakes">Mistake notebook</Link><p className="text-sm text-muted">Page {currentPage} of {pageCount}</p></div>
        </div>
        {visibleActivity.length ? (
          <ol className="mt-4 divide-y divide-border">
            {visibleActivity.map((item) => (
              <li key={item.id} className="flex flex-wrap items-center justify-between gap-3 py-4">
                <div>
                  <p className="font-medium">{item.chapterTitle}</p>
                  <p className="text-sm text-muted">{item.detail}</p>
                </div>
                <time className="text-sm text-muted" dateTime={item.at}>
                  {new Intl.DateTimeFormat("en", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Dhaka" }).format(new Date(item.at))}
                </time>
              </li>
            ))}
          </ol>
        ) : (
          <p className="mt-5 rounded-2xl border border-dashed border-border p-6 text-sm text-muted">No study activity yet. Complete a practice set or exam to start building your history.</p>
        )}
        {pageCount > 1 && (
          <nav aria-label="Activity history pages" className="mt-4 flex items-center justify-between border-t border-border pt-4">
            {currentPage > 1 ? <Link className="rounded-lg px-3 py-2 text-sm font-semibold text-accent hover:bg-surface-muted focus-visible:outline-offset-2" href={`/analytics?page=${currentPage - 1}`}>← Newer activity</Link> : <span />}
            {currentPage < pageCount ? <Link className="rounded-lg px-3 py-2 text-sm font-semibold text-accent hover:bg-surface-muted focus-visible:outline-offset-2" href={`/analytics?page=${currentPage + 1}`}>Older activity →</Link> : <span />}
          </nav>
        )}
      </section>
    </div>
  );
}
