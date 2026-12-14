import { PublicFooter } from "@/components/layout/public-footer";
import { PublicHeader } from "@/components/layout/public-header";

export default function Home() {
  return (
    <>
      <PublicHeader />
      <main className="mx-auto flex w-full max-w-7xl flex-1 items-center justify-center px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-2xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-accent">A clear plan for your next step</p>
          <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">Bank Exam Preparation</h1>
          <p className="mt-5 text-lg text-muted">Build understanding, practice with purpose, and track your progress toward Bangladesh Bank and Combined Bank exams.</p>
        </div>
      </main>
      <PublicFooter />
    </>
  );
}
