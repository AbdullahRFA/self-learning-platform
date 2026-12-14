import type { Metadata } from "next";
import Link from "next/link";

import { syllabusRegistry } from "@/content/it-bank/syllabus-registry";
import { ChapterList } from "@/components/progress/chapter-list";

export const metadata: Metadata = {
  title: "IT Bank chapters",
  description: "Choose a chapter from the IT Bank exam preparation syllabus.",
};

export default function ItBankPage() {
  return (
    <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      <Link className="w-fit text-sm font-semibold text-accent hover:underline" href="/dashboard">
        ← Dashboard
      </Link>
      <p className="mt-8 text-sm font-semibold text-accent">IT Bank preparation</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Choose a chapter</h1>
      <p className="mt-3 max-w-2xl text-muted">Work through all 30 chapters and 169 sub-topics at your own pace.</p>

      <ChapterList chapters={syllabusRegistry} />
    </main>
  );
}
