"use client";

export default function AnalyticsError({ reset }: { reset: () => void }) {
  return <section className="rounded-3xl border border-border bg-surface p-6" role="alert">
    <h1 className="text-xl font-bold">Analytics could not be loaded</h1>
    <p className="mt-2 text-sm text-muted">Your activity is safe. Try loading it again.</p>
    <button className="mt-4 min-h-11 rounded-xl bg-accent px-4 py-2 font-semibold text-white focus-visible:outline-offset-4" onClick={reset} type="button">Try again</button>
  </section>;
}
