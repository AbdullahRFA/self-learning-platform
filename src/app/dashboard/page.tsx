import Link from "next/link";

import { signOutAction } from "@/features/auth/login-actions";
import { Button } from "@/components/ui/button";
import { getDashboardSummary } from "@/lib/supabase/dal";

const tracks = [
  {
    title: "General Bank Preparation",
    description: "Build your foundation across the core subjects for general bank exams.",
    href: "/general-bank",
    label: "Explore subjects",
  },
  {
    title: "IT Bank Preparation",
    description: "Study the 30 chapter IT syllabus for Bangladesh Bank and combined bank exams.",
    href: "/syllabus",
    label: "View IT syllabus",
  },
];

export default async function DashboardPage() {
  const summary = await getDashboardSummary();

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-8 px-4 py-10 sm:px-6 sm:py-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-accent">BankPrep</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight">Your dashboard</h1>
          <p className="mt-2 text-muted">Welcome back, {summary.name ?? "learner"}.</p>
        </div>
        <form action={signOutAction}>
          <Button variant="secondary" type="submit">Sign out</Button>
        </form>
      </div>

      <section aria-labelledby="preparation-heading" className="rounded-3xl border border-border bg-surface p-5 shadow-sm sm:p-8">
        <div className="mb-6">
          <p className="text-sm font-semibold text-accent">Choose your track</p>
          <h2 id="preparation-heading" className="mt-1 text-2xl font-bold">Bank Exam Preparation</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {tracks.map((track) => (
            <article key={track.title} className="flex min-h-48 flex-col items-start rounded-2xl border border-border bg-background p-5 sm:p-6">
              <h3 className="text-xl font-semibold">{track.title}</h3>
              <p className="mt-2 flex-1 text-sm text-muted">{track.description}</p>
              <Link className="mt-5 inline-flex min-h-11 items-center rounded-xl bg-accent px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90 focus-visible:outline-offset-4" href={track.href}>
                {track.label}
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section aria-label="Study summary" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <article className="rounded-2xl border border-border bg-surface p-5">
          <h2 className="text-sm font-medium text-muted">IT Bank progress</h2>
          <p className="mt-2 text-2xl font-bold">{summary.completedChapters} / 30 Chapters</p>
          <p className="mt-1 text-sm text-muted">Completed chapters</p>
        </article>
        <article className="rounded-2xl border border-border bg-surface p-5">
          <h2 className="text-sm font-medium text-muted">Study streak</h2>
          <p className="mt-2 text-2xl font-bold">{summary.streak} {summary.streak === 1 ? "day" : "days"}</p>
          <p className="mt-1 text-sm text-muted">Keep a steady study rhythm</p>
        </article>
        <article className="rounded-2xl border border-border bg-surface p-5 sm:col-span-2">
          <h2 className="text-sm font-medium text-muted">Resume learning</h2>
          {summary.resume ? (
            <>
              <p className="mt-2 font-semibold">{summary.resume.chapterTitle}</p>
              <p className="text-sm text-muted">{summary.resume.subtopicTitle}</p>
              <Link className="mt-3 inline-flex min-h-11 items-center rounded-xl border border-border px-4 py-2 text-sm font-semibold hover:bg-surface-muted focus-visible:outline-offset-4" href={summary.resume.href}>Resume</Link>
            </>
          ) : (
            <>
              <p className="mt-2 text-sm text-muted">Your last studied topic will appear here.</p>
              <Link className="mt-3 inline-flex min-h-11 items-center rounded-xl border border-border px-4 py-2 text-sm font-semibold hover:bg-surface-muted focus-visible:outline-offset-4" href="/syllabus">Start learning</Link>
            </>
          )}
        </article>
      </section>

      <section aria-labelledby="activity-heading" className="rounded-3xl border border-border bg-surface p-5 sm:p-7">
        <h2 id="activity-heading" className="text-xl font-bold">Recent activity</h2>
        {summary.activity.length > 0 ? (
          <ul className="mt-4 divide-y divide-border">
            {summary.activity.map((item) => (
              <li key={item.id} className="flex flex-wrap items-center justify-between gap-2 py-4">
                <div>
                  <p className="font-medium">{item.chapterTitle}</p>
                  <p className="text-sm text-muted">{item.questionsAttempted} questions practiced</p>
                </div>
                <time className="text-sm text-muted" dateTime={item.at}>{item.displayDate}</time>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 text-sm text-muted">No study activity yet. Practice questions to see your recent work here.</p>
        )}
      </section>

    </main>
  );
}
