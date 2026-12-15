export default function AnalyticsLoading() {
  return <div aria-live="polite" className="animate-pulse space-y-5" role="status">
    <span className="sr-only">Loading analytics…</span>
    <div className="h-10 w-64 rounded-lg bg-surface-muted" />
    <div className="h-64 rounded-3xl bg-surface-muted" />
    <div className="h-72 rounded-3xl bg-surface-muted" />
  </div>;
}
