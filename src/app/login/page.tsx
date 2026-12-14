import { AuthForm } from "@/components/auth/auth-form";
import { AuthPage } from "@/components/auth/auth-page";
import { safeInternalPath } from "@/lib/auth/safe-redirect";

export const instant = false;

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const params = await searchParams;
  return <AuthPage>
    <div className="w-full max-w-md">
      {params.confirmation === "invalid" && <p className="mb-4 rounded-xl border border-border bg-surface p-3 text-sm text-muted" role="status">That email link has expired or is invalid. Request a new one and try again.</p>}
      {params.oauth === "error" && <p className="mb-4 rounded-xl border border-border bg-surface p-3 text-sm text-muted" role="status">Google sign-in could not be completed. Please try again.</p>}
      <AuthForm mode="login" next={safeInternalPath(params.next)} />
    </div>
  </AuthPage>;
}
