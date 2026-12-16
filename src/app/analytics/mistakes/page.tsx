import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { MistakeNotebook } from "@/components/exam/mistake-notebook";
import { getMistakeNotebook } from "@/features/mistakes/data";

export const metadata: Metadata = {
  title: "Mistake notebook | Analytics",
  description: "Review questions you most recently answered incorrectly.",
};

export default function MistakesPage() {
  return <Suspense fallback={<main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6"><p role="status">Loading your mistake notebook…</p></main>}><NotebookContent /></Suspense>;
}

async function NotebookContent() {
  let groups;
  try {
    groups = await getMistakeNotebook();
  } catch {
    return <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6"><p className="rounded-xl border border-red-500/40 p-4" role="alert">Your mistake notebook could not be loaded. Please try again.</p></main>;
  }

  return <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 sm:py-12">
    <nav aria-label="Breadcrumb" className="text-sm text-muted"><Link className="font-semibold text-accent hover:underline" href="/analytics">Analytics</Link><span aria-hidden="true" className="mx-2">/</span><span aria-current="page">Mistake notebook</span></nav>
    <header className="mt-7"><p className="text-sm font-semibold text-accent">Learn from each attempt</p><h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Mistake notebook</h1><p className="mt-2 max-w-2xl text-muted">A question stays here until your latest answered attempt is correct. Skipped questions keep their previous result.</p></header>
    {groups.length ? <MistakeNotebook groups={groups} /> : <p className="mt-8 rounded-2xl border border-dashed border-border p-6 text-muted">No open mistakes in the available question banks. Questions with removed bank IDs are ignored.</p>}
  </main>;
}
