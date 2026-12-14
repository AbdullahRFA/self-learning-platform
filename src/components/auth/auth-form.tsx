"use client";

import { useActionState } from "react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { loginAction } from "@/features/auth/login-actions";
import { signInWithGoogleAction } from "@/features/auth/google-action";
import { registerAction } from "@/features/auth/register-action";
import { requestPasswordResetAction, updatePasswordAction } from "@/features/auth/recovery-actions";
import type { AuthFormState } from "@/features/auth/schemas";

type AuthMode = "register" | "login" | "forgot" | "reset";
const initialState: AuthFormState = { message: "" };

export function AuthForm({ mode, next = "/dashboard" }: { mode: AuthMode; next?: string }) {
  const [registerState, registerForm, registerPending] = useActionState(registerAction, initialState);
  const [loginState, loginForm, loginPending] = useActionState(loginAction, initialState);
  const [forgotState, forgotForm, forgotPending] = useActionState(requestPasswordResetAction, initialState);
  const [resetState, resetForm, resetPending] = useActionState(updatePasswordAction, initialState);

  const config = {
    register: { title: "Create your account", description: "Start building a steady study routine.", submit: "Create account", state: registerState, action: registerForm, pending: registerPending },
    login: { title: "Welcome back", description: "Sign in to continue your preparation.", submit: "Sign in", state: loginState, action: loginForm, pending: loginPending },
    forgot: { title: "Reset your password", description: "We’ll email reset instructions if an account matches.", submit: "Send reset link", state: forgotState, action: forgotForm, pending: forgotPending },
    reset: { title: "Choose a new password", description: "Use at least 8 characters for your new password.", submit: "Update password", state: resetState, action: resetForm, pending: resetPending },
  }[mode];

  return (
    <section className="w-full max-w-md rounded-3xl border border-border bg-surface p-6 shadow-[var(--shadow)] sm:p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight">{config.title}</h1>
        <p className="mt-2 text-sm text-muted">{config.description}</p>
      </div>
      <form action={config.action} className="grid gap-4">
        {mode === "register" && <Field id="fullName" label="Full name" autoComplete="name" />}
        {mode !== "reset" && <Field id="email" label="Email address" type="email" autoComplete={mode === "login" ? "email" : "email"} />}
        {(mode === "login" || mode === "register") && <Field id="password" label="Password" type="password" autoComplete={mode === "login" ? "current-password" : "new-password"} />}
        {mode === "reset" && <>
          <Field id="password" label="New password" type="password" autoComplete="new-password" />
          <Field id="confirmPassword" label="Confirm new password" type="password" autoComplete="new-password" />
        </>}
        {mode === "login" && <input type="hidden" name="next" value={next} />}
        {config.state.message && <p aria-live="polite" className={`rounded-xl px-3 py-2 text-sm ${config.state.success ? "bg-surface-muted text-foreground" : "text-[var(--danger)]"}`}>{config.state.message}</p>}
        <Button className="w-full" disabled={config.pending} type="submit">{config.pending ? "Please wait…" : config.submit}</Button>
      </form>
      {(mode === "login" || mode === "register") && <>
        <div className="my-5 flex items-center gap-3 text-xs text-muted" aria-hidden="true">
          <span className="h-px flex-1 bg-border" />
          <span>or</span>
          <span className="h-px flex-1 bg-border" />
        </div>
        <form action={signInWithGoogleAction}>
          <input type="hidden" name="next" value={mode === "login" ? next : "/dashboard"} />
          <Button className="w-full" type="submit" variant="secondary">Continue with Google</Button>
        </form>
      </>}
      <div className="mt-5 flex flex-wrap justify-between gap-3 text-sm text-muted">
        {mode === "login" && <Link className="underline underline-offset-4 hover:text-foreground" href="/forgot-password">Forgot password?</Link>}
        {(mode === "login" || mode === "forgot") && <Link className="underline underline-offset-4 hover:text-foreground" href="/register">Create an account</Link>}
        {mode === "register" && <Link className="underline underline-offset-4 hover:text-foreground" href="/login">Already registered? Sign in</Link>}
        {mode === "reset" && <Link className="underline underline-offset-4 hover:text-foreground" href="/login">Back to sign in</Link>}
      </div>
    </section>
  );
}

function Field({ id, label, type = "text", autoComplete }: { id: string; label: string; type?: string; autoComplete: string }) {
  return <div className="grid gap-1.5">
    <Label htmlFor={id}>{label}</Label>
    <Input autoComplete={autoComplete} id={id} maxLength={id === "password" || id === "confirmPassword" ? 128 : 254} name={id} required type={type} />
  </div>;
}
