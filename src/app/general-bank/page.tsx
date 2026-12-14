import Link from "next/link";

const subjects = ["Bangla", "English", "Math", "General Knowledge", "Analytical Ability"];

export default function GeneralBankPage() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-10 sm:px-6 sm:py-12">
      <Link href="/dashboard" className="w-fit text-sm font-semibold text-accent hover:underline">← Dashboard</Link>
      <p className="mt-8 text-sm font-semibold text-accent">General Bank</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight">General Bank Preparation</h1>
      <p className="mt-3 max-w-2xl text-muted">Subject materials are being prepared. Choose a subject to see its availability.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {subjects.map((subject) => (
          <article key={subject} className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
            <h2 className="text-lg font-semibold">{subject}</h2>
            <p className="mt-2 text-sm text-muted">Coming soon</p>
          </article>
        ))}
      </div>
    </main>
  );
}
