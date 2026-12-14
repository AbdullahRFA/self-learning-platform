import { AuthForm } from "@/components/auth/auth-form";
import { AuthPage } from "@/components/auth/auth-page";

export default function ForgotPasswordPage() {
  return <AuthPage><AuthForm mode="forgot" /></AuthPage>;
}
