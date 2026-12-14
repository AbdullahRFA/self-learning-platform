export default function DashboardLoading() {
  return (
    <main aria-label="Loading dashboard" className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 py-10 sm:px-6 sm:py-12">
      <div className="h-16 animate-pulse rounded-2xl bg-surface-muted" />
      <div className="h-72 animate-pulse rounded-3xl bg-surface-muted" />
      <div className="h-48 animate-pulse rounded-3xl bg-surface-muted" />
    </main>
  );
}
