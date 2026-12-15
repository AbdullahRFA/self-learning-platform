"use client";

import dynamic from "next/dynamic";

import type { AnalyticsSummary } from "@/features/analytics/aggregation";

const AnalyticsChartsView = dynamic(
  () => import("./analytics-charts").then((module) => module.AnalyticsChartsView),
  {
    loading: () => <div aria-label="Loading charts" className="h-72 animate-pulse rounded-3xl bg-surface-muted" role="status" />,
  },
);

export function AnalyticsCharts({ summary }: { summary: AnalyticsSummary }) {
  return <AnalyticsChartsView summary={summary} />;
}
