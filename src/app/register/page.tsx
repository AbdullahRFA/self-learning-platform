import { AuthForm } from "@/components/auth/auth-form";
import { AuthPage } from "@/components/auth/auth-page";

export default function RegisterPage() {
  return <AuthPage><AuthForm mode="register" /></AuthPage>;
}
