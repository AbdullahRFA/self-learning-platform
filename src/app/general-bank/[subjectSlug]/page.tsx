import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  generalBankSubjects,
  getGeneralBankSubject,
} from "@/content/general-bank/subjects";

type SubjectPageProps = PageProps<"/general-bank/[subjectSlug]">;

export function generateStaticParams() {
  return generalBankSubjects.map(({ slug }) => ({ subjectSlug: slug }));
}

export async function generateMetadata({
  params,
}: SubjectPageProps): Promise<Metadata> {
  const { subjectSlug } = await params;
  const subject = getGeneralBankSubject(subjectSlug);

  return subject
    ? {
        title: `${subject.title} | General Bank`,
        description: `General Bank ${subject.title} study materials are coming soon.`,
      }
    : { title: "Subject not found" };
}

export default async function GeneralBankSubjectPage({
  params,
}: SubjectPageProps) {
  const { subjectSlug } = await params;
  const subject = getGeneralBankSubject(subjectSlug);
  if (!subject) notFound();

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 py-10 sm:px-6 sm:py-12">
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <Link
          className="font-semibold text-accent hover:underline"
          href="/general-bank"
        >
          General Bank
        </Link>
        <span aria-hidden="true" className="mx-2">
          /
        </span>
        <span aria-current="page">{subject.title}</span>
      </nav>

      <section className="mt-8 rounded-2xl border border-border bg-surface p-6 sm:p-8">
        <p className="text-sm font-semibold text-accent">General Bank subject</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
          {subject.title}
        </h1>
        <p className="mt-4 text-lg font-semibold">Coming soon</p>
        <p className="mt-2 max-w-2xl text-muted">
          The syllabus and study materials for this subject are being prepared.
          They will appear here when the content plan is ready.
        </p>
      </section>
    </main>
  );
}
