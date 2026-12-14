import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 py-16 text-center">
      <p className="text-sm font-semibold tracking-wide text-zinc-500">404</p>
      <h1 className="text-3xl font-semibold tracking-tight">Page not found</h1>
      <p className="max-w-md text-zinc-600 dark:text-zinc-400">
        The page you requested does not exist.
      </p>
      <Link
        className="rounded-md underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4"
        href="/"
      >
        Return home
      </Link>
    </main>
  );
}
