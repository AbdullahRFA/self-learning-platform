"use client";

export default function DashboardError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-4 py-16 sm:px-6">
      <section role="alert" className="rounded-3xl border border-border bg-surface p-6 sm:p-8">
        <h1 className="text-2xl font-bold">Dashboard unavailable</h1>
        <p className="mt-2 text-muted">We could not load your study summary. Please try again.</p>
        <button className="mt-5 min-h-11 rounded-xl bg-accent px-4 py-2 font-semibold text-white focus-visible:outline-offset-4" onClick={reset}>Try again</button>
      </section>
    </main>
  );
}
