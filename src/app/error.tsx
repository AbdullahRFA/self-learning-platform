"use client";

export default function Error({ retry }: { error: Error; retry: () => void }) {
  return (
    <main
      className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 py-16 text-center"
      role="alert"
    >
      <h1 className="text-3xl font-semibold tracking-tight">
        Something went wrong
      </h1>
      <p className="max-w-md text-zinc-600 dark:text-zinc-400">
        Please try again. If the problem continues, come back later.
      </p>
      <button
        className="rounded-md border border-zinc-300 px-4 py-2 font-medium focus-visible:outline-2 focus-visible:outline-offset-4 dark:border-zinc-700"
        onClick={retry}
        type="button"
      >
        Try again
      </button>
    </main>
  );
}
