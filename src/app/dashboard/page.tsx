import { signOutAction } from "@/features/auth/login-actions";
import { Button } from "@/components/ui/button";
import { requireAuthenticatedUser } from "@/lib/supabase/dal";

export const instant = false;

export default async function DashboardPage() {
  const { claims } = await requireAuthenticatedUser();
  const email = typeof claims?.email === "string" ? claims.email : "your account";
  return <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-6 px-4 py-12 sm:px-6">
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <p className="text-sm font-semibold text-accent">BankPrep</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight">Your dashboard</h1>
        <p className="mt-2 text-muted">Signed in as {email}</p>
      </div>
      <form action={signOutAction}><Button variant="secondary" type="submit">Sign out</Button></form>
    </div>
    <section className="rounded-3xl border border-border bg-surface p-6">
      <h2 className="text-lg font-semibold">Your study space is ready</h2>
      <p className="mt-2 text-sm text-muted">Your study dashboard will grow as you work through the syllabus.</p>
    </section>
  </main>;
}
