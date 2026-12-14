import type { Metadata } from "next";
import Link from "next/link";
import { PublicFooter } from "@/components/layout/public-footer";
import { PublicHeader } from "@/components/layout/public-header";

export const metadata: Metadata = {
  title: "Prepare for Bank IT Exams with a Clear Study Path",
  description:
    "Build understanding and prepare for Bangladesh Bank and Combined Bank IT exams with a structured path to learn, practice, test, and review.",
  openGraph: {
    title: "BankPrep — Bank IT Exam Preparation",
    description:
      "A structured preparation platform for Bangladesh Bank and Combined Bank IT exam candidates.",
    type: "website",
  },
};

const masterySteps = [
  {
    number: "01",
    title: "Read & visualize",
    description:
      "Start with a focused explanation and visual walkthrough of each topic.",
  },
  {
    number: "02",
    title: "Practice",
    description:
      "Work through targeted questions while the ideas are still fresh.",
  },
  {
    number: "03",
    title: "Test",
    description: "Check your understanding with MCQ and written exam practice.",
  },
  {
    number: "04",
    title: "Review & retake",
    description:
      "Revisit difficult questions, learn from mistakes, and try again.",
  },
];

export default function Home() {
  return (
    <>
      <PublicHeader />
      <main className="flex-1">
        <section className="relative isolate overflow-hidden border-b border-border">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,color-mix(in_srgb,var(--accent)_14%,transparent),transparent_55%)]"
          />
          <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-28">
            <div className="max-w-3xl">
              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-sm font-medium text-muted">
                <span
                  aria-hidden="true"
                  className="size-2 rounded-full bg-accent"
                />
                A structured path for bank IT exam preparation
              </p>
              <h1 className="text-balance text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Learn with clarity.{" "}
                <span className="text-accent">Prepare with purpose.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-muted sm:text-xl">
                Build your understanding topic by topic for Bangladesh Bank and
                Combined Bank IT exams. Move from clear explanations to
                practice, exam-style tests, and thoughtful review.
              </p>
              <Link
                className="mt-8 inline-flex min-h-12 items-center justify-center rounded-xl bg-accent px-5 py-3 text-base font-semibold text-[var(--accent-foreground)] transition-colors hover:bg-[var(--accent-strong)]"
                href="#study-path"
              >
                Explore the study path
                <span aria-hidden="true" className="ml-2">
                  ↓
                </span>
              </Link>
            </div>

            <div
              aria-labelledby="learning-cycle-title"
              className="rounded-3xl border border-border bg-surface p-5 shadow-[var(--shadow)] sm:p-7"
            >
              <div className="mb-6 flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-muted">
                    Your learning cycle
                  </p>
                  <p className="mt-1 text-xl font-semibold tracking-tight">
                    One topic at a time
                  </p>
                </div>
                <span className="rounded-full bg-surface-muted px-3 py-1 text-xs font-semibold text-accent">
                  LEARN · APPLY · IMPROVE
                </span>
              </div>
              <ol className="space-y-3">
                {masterySteps.map((step, index) => (
                  <li
                    className="flex items-center gap-4 rounded-2xl bg-surface-muted p-4"
                    key={step.number}
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-surface text-sm font-bold text-accent">
                      {step.number}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold">{step.title}</p>
                      <p className="mt-0.5 text-sm text-muted">
                        {step.description}
                      </p>
                    </div>
                    {index < masterySteps.length - 1 ? (
                      <span
                        aria-hidden="true"
                        className="hidden text-accent sm:block"
                      >
                        →
                      </span>
                    ) : null}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="study-path"
          className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
              A repeatable way to learn
            </p>
            <h2
              className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl"
              id="study-path"
            >
              Turn each topic into progress
            </h2>
            <p className="mt-4 text-lg text-muted">
              Move through a consistent learning cycle, then use review to
              decide what to revisit next.
            </p>
          </div>
          <ol className="mt-9 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {masterySteps.map((step) => (
              <li
                className="rounded-2xl border border-border bg-surface p-5"
                key={step.number}
              >
                <p className="text-sm font-bold tracking-wide text-accent">
                  STEP {step.number}
                </p>
                <h3 className="mt-3 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </section>
      </main>
      <PublicFooter />
    </>
  );
}
