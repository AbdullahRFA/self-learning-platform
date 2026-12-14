import { AuthForm } from "@/components/auth/auth-form";
import { AuthPage } from "@/components/auth/auth-page";
import { requireAuthenticatedUser } from "@/lib/supabase/dal";

export const instant = false;

export default async function ResetPasswordPage() {
  await requireAuthenticatedUser();
  return <AuthPage><AuthForm mode="reset" /></AuthPage>;
}
